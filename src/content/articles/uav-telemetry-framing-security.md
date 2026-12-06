# Telemetry Framing, Replay Resistance & SITL Fault Injection in Autonomous Drone Links

> [!NOTE]
> **Architecture Proposal & Reference C Logic** — This document presents a proposed authenticated telemetry frame format and a unit-tested C sliding-window anti-replay reference implementation intended for local Software-In-The-Loop (SITL) and UDP loopback simulation labs. It is **not** a flight-certified autopilot security stack.

## 1. Problem Statement

Autonomous aerial systems rely on continuous bidirectional telemetry between the onboard flight controller (or companion computer) and the Ground Control Station (GCS). Lightweight RF telemetry links historically prioritized low latency and minimal byte overhead, leaving unauthenticated channels vulnerable to:

1. **Packet Spoofing**: Injecting unauthorized waypoint or mode-change commands (`SET_MODE`, `COMMAND_LONG`).
2. **Replay Attacks**: Capturing legitimate command frames and re-transmitting them later out of context.
3. **Replay-Window Poisoning (DoS)**: Sending an *unauthenticated* packet with a forged high sequence number (`0x7FFFFFF0`) to advance a naive receiver's window and cause legitimate packets to be dropped.
4. **Telemetry Desynchronization**: Inducing estimator drift or unhandled failsafe transitions when frames arrive corrupted, duplicated, or out of order.

## 2. Proposed Authenticated Telemetry Frame

To evaluate link resilience in a local Python/C simulation environment, consider a compact framed packet:

```text
+--------+--------+--------+--------+--------+------------------+------------------+
| STX    | LEN    | SEQ    | SYS_ID | MSG_ID | PAYLOAD (0..N B) | MAC / TAG (16 B) |
| 1 Byte | 1 Byte | 4 Byte | 1 Byte | 1 Byte | Variable         | HMAC / Poly1305  |
+--------+--------+--------+--------+--------+------------------+------------------+
```

- **`SEQ` (32-bit Modular Counter)**: Incremented on every transmitted frame modulo $2^{32}$.
- **`MAC / TAG`**: Computed over `(LEN || SEQ || SYS_ID || MSG_ID || PAYLOAD)` under a session key. **Crucial invariant:** the receiver MUST verify the MAC in constant time *before* mutating any anti-replay state.

## 3. Modular Sliding-Window Anti-Replay Design in C

A naive `seq > st->last_seq` check fails when a `uint32_t` counter wraps from `0xFFFFFFFF` back to `0x00000000`, and a single-step `verify_sequence_window()` function risks poisoning `last_seq` if called before MAC verification.

The reference implementation below solves both issues by:
1. Using **signed 32-bit modular arithmetic** (`int32_t delta = (int32_t)(seq - st->last_seq)`) so wraparound across `0xFFFFFFFF -> 0x00000000` works seamlessly across the half-space ($< 2^{31}$).
2. Splitting verification into a **read-only pre-check** (`replay_window_check`) and a **post-authentication commit** (`replay_window_commit`), ensuring unauthenticated spoofed packets can never advance `last_seq` or set bitmap bits.
3. Providing explicit `replay_window_reset()` semantics for session initialization and key rotation.

```c
#include <stdint.h>
#include <stdbool.h>

#define REPLAY_WINDOW_SIZE 64u

typedef struct {
    uint32_t last_seq;
    uint64_t window_bitmap; /* Bit 0 == last_seq, Bit k == (last_seq - k) */
    bool     initialized;
} replay_state_t;

void replay_window_reset(replay_state_t *st) {
    st->last_seq = 0u;
    st->window_bitmap = 0ULL;
    st->initialized = false;
}

/*
 * Phase 1 (Read-Only): Fast pre-check before or alongside MAC verification.
 * Does NOT mutate replay state, preventing unauthenticated DoS poisoning.
 */
bool replay_window_check(const replay_state_t *st, uint32_t seq) {
    if (!st->initialized) {
        return true;
    }

    int32_t delta = (int32_t)(seq - st->last_seq);
    if (delta > 0) {
        /* Strictly newer in modular 2^32 space (within 2^31 - 1 ahead) */
        return true;
    }
    if (delta == 0) {
        return false; /* Exact duplicate of highest seen sequence */
    }

    /* Older packet: distance back from last_seq (handle INT32_MIN safely) */
    uint32_t behind = st->last_seq - seq;
    if (behind >= REPLAY_WINDOW_SIZE) {
        return false; /* Outside 64-packet sliding window */
    }

    return (st->window_bitmap & (1ULL << behind)) == 0ULL;
}

/*
 * Phase 2 (State Mutation): Call ONLY AFTER constant-time MAC verification succeeds.
 */
bool replay_window_commit(replay_state_t *st, uint32_t seq) {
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
```

### Receiver Processing Order (Authenticate-Before-Update)

```c
bool process_telemetry_frame(replay_state_t *st, const frame_t *frame, const uint8_t *key) {
    if (!replay_window_check(st, frame->seq)) {
        return false; /* Fast reject of stale/replayed frame */
    }
    if (!verify_mac_constant_time(frame, key)) {
        return false; /* Reject forged frame WITHOUT touching replay state */
    }
    return replay_window_commit(st, frame->seq);
}
```

## 4. Verified Edge Cases (`tests/test_replay_window.c`)

The C reference logic above is validated by an automated C unit test suite (`tests/test_replay_window.c`) covering:
- **Initialization & Reset**: First authenticated packet initializes `last_seq`; `replay_window_reset()` clears state cleanly on session re-key.
- **Duplicate Rejection**: Replaying `last_seq` or any previously committed sequence inside the 64-packet window returns `false`.
- **Out-of-Order Acceptance**: Packets arriving late within `1..63` behind `last_seq` are accepted exactly once and then rejected on replay.
- **Window Boundary**: Distance `63` is accepted (if unseen); distance `64` is strictly rejected.
- **32-bit Wraparound**: Advancing across `0xFFFFFFFE -> 0xFFFFFFFF -> 0x00000000 -> 0x00000002` preserves out-of-order tracking for `0xFFFFFFFF` and rejects duplicates across the wrap boundary.
- **Unauthenticated High-Sequence Rejection**: A spoofed packet with `seq = last_seq + 10000` that fails MAC verification leaves `last_seq` and `window_bitmap` completely untouched.

## 5. Limitations & Safety Scope

- **Protocol Proposal**: This study focuses on packet-layer integrity and replay resistance; it does **not** address physical-layer RF jamming or key provisioning/rotation protocols.
- **Session Re-Keying Requirement**: In real deployments, the session key should be rotated well before $2^{31}$ frames are transmitted to guarantee uniqueness of `(key, seq)` pairs.
- **Simulation Only**: Designed strictly for local SITL and UDP loopback experimentation, not flight-tested aircraft deployment.
