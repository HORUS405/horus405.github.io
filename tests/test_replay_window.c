#include <assert.h>
#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>

#define REPLAY_WINDOW_SIZE 64u

typedef struct {
    uint32_t last_seq;
    uint64_t window_bitmap;
    bool     initialized;
} replay_state_t;

static void replay_window_reset(replay_state_t *st) {
    st->last_seq = 0u;
    st->window_bitmap = 0ULL;
    st->initialized = false;
}

static bool replay_window_check(const replay_state_t *st, uint32_t seq) {
    if (!st->initialized) {
        return true;
    }

    int32_t delta = (int32_t)(seq - st->last_seq);
    if (delta > 0) {
        return true;
    }
    if (delta == 0) {
        return false;
    }

    uint32_t behind = st->last_seq - seq;
    if (behind >= REPLAY_WINDOW_SIZE) {
        return false;
    }

    return (st->window_bitmap & (1ULL << behind)) == 0ULL;
}

static bool replay_window_commit(replay_state_t *st, uint32_t seq) {
    if (!replay_window_check(st, seq)) {
        return false;
    }

    if (!st->initialized) {
        st->last_seq = seq;
        st->window_bitmap = 1ULL;
        st->initialized = true;
        return true;
    }

    int32_t delta = (int32_t)(seq - st->last_seq);
    if (delta > 0) {
        uint32_t shift = (uint32_t)delta;
        if (shift >= REPLAY_WINDOW_SIZE) {
            st->window_bitmap = 1ULL;
        } else {
            st->window_bitmap = (st->window_bitmap << shift) | 1ULL;
        }
        st->last_seq = seq;
        return true;
    }

    uint32_t behind = st->last_seq - seq;
    st->window_bitmap |= (1ULL << behind);
    return true;
}

/* Simulated receiver enforcing authenticate-before-update */
static bool process_packet(replay_state_t *st, uint32_t seq, bool mac_valid) {
    if (!replay_window_check(st, seq)) {
        return false;
    }
    if (!mac_valid) {
        return false;
    }
    return replay_window_commit(st, seq);
}

int main(void) {
    replay_state_t st;
    replay_window_reset(&st);

    /* 1. Initialization & duplicate rejection */
    assert(process_packet(&st, 100u, true) == true);
    assert(st.initialized == true && st.last_seq == 100u);
    assert(process_packet(&st, 100u, true) == false); /* exact duplicate */

    /* 2. Out-of-order acceptance & replay rejection */
    assert(process_packet(&st, 105u, true) == true);
    assert(process_packet(&st, 103u, true) == true);  /* unseen out-of-order */
    assert(process_packet(&st, 103u, true) == false); /* replay of out-of-order */
    assert(process_packet(&st, 100u, true) == false); /* replay of earlier packet */

    /* 3. Window boundary: 63 behind accepted, 64 behind rejected */
    replay_window_reset(&st);
    assert(process_packet(&st, 200u, true) == true);
    assert(process_packet(&st, 200u - 63u, true) == true);  /* bit 63: valid */
    assert(process_packet(&st, 200u - 63u, true) == false); /* duplicate at bit 63 */
    assert(process_packet(&st, 200u - 64u, true) == false); /* outside window */

    /* 4. Unauthenticated high-sequence packet must NOT poison state */
    uint32_t prev_seq = st.last_seq;
    uint64_t prev_map = st.window_bitmap;
    assert(process_packet(&st, prev_seq + 50000u, false) == false);
    assert(st.last_seq == prev_seq);
    assert(st.window_bitmap == prev_map);
    assert(process_packet(&st, prev_seq + 1u, true) == true);

    /* 5. 32-bit modular wraparound (0xFFFFFFFE -> 0x00000002) */
    replay_window_reset(&st);
    assert(process_packet(&st, 0xFFFFFFFEu, true) == true);
    assert(process_packet(&st, 0x00000002u, true) == true);  /* wrapped forward by 4 */
    assert(st.last_seq == 0x00000002u);
    assert(process_packet(&st, 0xFFFFFFFFu, true) == true);  /* out-of-order across wrap */
    assert(process_packet(&st, 0xFFFFFFFFu, true) == false); /* duplicate across wrap */
    assert(process_packet(&st, 0xFFFFFFFEu, true) == false); /* already seen before wrap */
    assert(process_packet(&st, 0x00000000u, true) == true);  /* unseen zero across wrap */
    assert(process_packet(&st, 0x00000000u, true) == false); /* duplicate zero */

    /* 6. Large forward jump >= 64 resets bitmap cleanly */
    assert(process_packet(&st, 0x00000100u, true) == true);
    assert(st.window_bitmap == 1ULL);
    assert(process_packet(&st, 0x00000002u, true) == false);

    printf("PASS: all 6 UAV sliding-window anti-replay test suites passed.\n");
    return 0;
}
