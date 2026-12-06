# Telemetry Framing, Replay Resistance & SITL Fault Injection in Autonomous Drone Links

> [!NOTE]
> **Research Note & Architecture Study** — Exploring the intersection of embedded systems, UAV telemetry protocols, and offensive security threat modeling. All concepts described here apply strictly to local Software-In-The-Loop (SITL) simulation labs.

## 1. Problem Statement

Autonomous aerial systems rely on continuous bidirectional telemetry between the onboard flight controller (and companion computer) and the Ground Control Station (GCS). Standard lightweight framing protocols prioritize low latency and minimal byte overhead over untrusted RF links, which historically left unauthenticated links vulnerable to:
1. **Packet Spoofing**: Injecting unauthorized waypoint or mode-change commands (`SET_MODE`, `COMMAND_LONG`).
2. **Replay Attacks**: Capturing legitimate signed or unsigned command frames and re-transmitting them out of context.
3. **Telemetry Desynchronization & Link Dropouts**: Inducing estimator drift or unhandled failsafe transitions when packets arrive corrupted or out of order.

## 2. Framed Telemetry Packet Structure

To evaluate link resilience in a local Python/C simulation environment, consider a compact authenticated telemetry frame:

```text
+--------+--------+--------+--------+--------+------------------+------------------+
| STX    | LEN    | SEQ    | SYS_ID | MSG_ID | PAYLOAD (0..N B) | MAC / TAG (16 B) |
| 1 Byte | 1 Byte | 4 Byte | 1 Byte | 1 Byte | Variable         | HMAC / Poly1305  |
+--------+--------+--------+--------+--------+------------------+------------------+
```

- **`SEQ` (32-bit Monotonic Counter)**: Incremented on every transmitted frame. The receiver maintains a sliding replay window tracking the highest verified sequence number $S_{\max}$.
- **`MAC / TAG`**: Computed over `(LEN || SEQ || SYS_ID || MSG_ID || PAYLOAD)` using a pre-shared key in the simulation lab.

## 3. Anti-Replay Verification Logic in C

```c
#include <stdint.h>
#include <stdbool.h>

typedef struct {
    uint32_t last_seq;
    uint64_t window_bitmap;
    bool     initialized;
} replay_state_t;

bool verify_sequence_window(replay_state_t *st, uint32_t seq) {
    if (!st->initialized) {
        st->last_seq = seq;
        st->window_bitmap = 1ULL;
        st->initialized = true;
        return true;
    }

    if (seq > st->last_seq) {
        uint32_t shift = seq - st->last_seq;
        if (shift >= 64) {
            st->window_bitmap = 1ULL;
        } else {
            st->window_bitmap = (st->window_bitmap << shift) | 1ULL;
        }
        st->last_seq = seq;
        return true;
    }

    uint32_t diff = st->last_seq - seq;
    if (diff >= 64) {
        return false; // Frame too old (outside 64-packet sliding window)
    }

    uint64_t mask = (1ULL << diff);
    if (st->window_bitmap & mask) {
        return false; // Duplicate / replayed frame rejected!
    }

    st->window_bitmap |= mask;
    return true;
}
```

## 4. SITL Fault Injection & Failsafe Verification

Before any firmware or navigation algorithm is considered reliable, it must be tested against deterministic failure modes in Software-In-The-Loop (SITL):
- **Heartbeat Timeout**: Simulating complete telemetry loss for $\Delta t > 3.0\text{ s}$ and verifying deterministic transition to `HOLD` or `RTL` (Return-to-Launch).
- **Corrupted Sensor/GPS Frames**: Injecting bit flips and verifying CRC/MAC rejection before state estimators consume invalid coordinates.
- **Replay Burst Injection**: Replaying captured takeoff/disarm commands and confirming that the monotonic sequence window drops 100% of replayed packets without starving valid frames.

> [!WARNING]
> **Safety & Authenticity Disclaimer** — These protocol experiments are designed for local software simulation (`UDP` loopback / SITL) and benchtop microcontroller testing, not flight-tested aircraft deployment.
