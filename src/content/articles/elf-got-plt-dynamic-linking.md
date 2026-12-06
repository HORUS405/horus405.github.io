# ELF Dynamic Linking Internals: Procedure Linkage Table (PLT) & Global Offset Table (GOT)

> [!NOTE]
> **Lab Research Note** — Derived from HORUS405's local reverse-engineering and binary exploitation laboratory notes (`GOT and PLT.md` & `Dynamic Linking.md`).

## 1. Problem Statement

When a C program calls an external function such as `puts()` or `printf()`, the compiler does not know the runtime memory address where `libc.so.6` will be mapped—especially when **Address Space Layout Randomization (ASLR)** randomizes shared library base addresses on every execution.

How does a compiled ELF executable call functions inside shared libraries efficiently without modifying its read-only code segment (`.text`) at runtime?

## 2. Background: Position-Independent Code & Indirection

To keep the `.text` segment read-only (`r-x`) and shareable across processes, the compiler introduces a two-table indirection mechanism:
1. **`.plt` (Procedure Linkage Table)** — Located in an executable (`r-x`) code section. Contains small stub instructions ("trampolines") that jump to addresses stored in the GOT.
2. **`.got.plt` (Global Offset Table for PLT)** — Located in a writable data section (`rw-` unless Full RELRO is enabled). Holds the actual runtime pointers to resolved external functions.

## 3. Lazy Binding Walkthrough (First Call vs. Subsequent Calls)

### 3.1 First Invocation of `puts@plt`

Before `puts()` is called for the first time, its `.got.plt` entry does **not** point to `libc` yet. Instead, it points back to the second instruction inside `puts@plt`!

```text
[ main() ]
    │
    ▼
call puts@plt
    │
    ├──► [ puts@plt ]
    │      1. jmp QWORD PTR [puts@got.plt]  ──► (Initially points back to step 2!)
    │      2. push relocation_index
    │      3. jmp .plt[0] (Dynamic Linker Resolver Stub)
    │
    ▼
[ _dl_runtime_resolve (inside ld.so) ]
    │  Looks up "puts" symbol in libc.so.6
    │  Writes real libc address of puts() into [puts@got.plt]
    │  Jumps to real puts() in libc
```

### 3.2 Second Invocation of `puts@plt`

Once `_dl_runtime_resolve` patches `[puts@got.plt]` with the resolved `libc` address:

```text
[ main() ]
    │
    ▼
call puts@plt
    │
    └──► [ puts@plt ]
           1. jmp QWORD PTR [puts@got.plt] ──► Jumps directly to puts() in libc.so.6!
```

## 4. Security Implications & Exploitation Boundaries

Because `.got.plt` is writable during execution under **Partial RELRO** (the default in many compilers unless `-Wl,-z,now` is specified):
- An **arbitrary write primitive** (such as a format-string vulnerability `%n` or a heap tcache/unlink write-what-where) can overwrite an entry in `.got.plt` (e.g., overwriting `puts@got.plt` with `system` or a `one_gadget`).
- The next time the program executes `call puts@plt`, control flow is redirected to the attacker-supplied address.

### Mitigation: Partial RELRO vs. Full RELRO

| Mitigation Mode | Compiler Flag | `.got.plt` Permissions | Lazy Binding | GOT Overwrite Feasible? |
| :--- | :--- | :--- | :--- | :--- |
| **No RELRO** | `-Wl,-z,norelro` | `rw-` (Writable) | Enabled | Yes (`.dynamic` & `.got.plt` writable) |
| **Partial RELRO** | `-Wl,-z,relro` | `rw-` (Writable) | Enabled | Yes (`.got.plt` remains writable) |
| **Full RELRO** | `-Wl,-z,relro,-z,now` | `r--` (Read-Only) | Disabled (Resolved at startup) | No (`mprotect` marks GOT read-only before `main`) |

## 5. Inspecting PLT & GOT in GDB (`pwndbg`)

```bash
# View PLT stubs and their corresponding GOT targets
pwndbg> plt
pwndbg> got

# Disassemble a specific PLT trampoline
pwndbg> x/4i puts@plt
```

## 6. Key Takeaways

- The PLT/GOT mechanism cleanly separates read-only instruction pages from runtime-relocated data pointers.
- Understanding lazy binding (`_dl_runtime_resolve`) is essential both for low-level systems engineering (like building ELF packers in `myPacker`) and for binary exploitation (GOT overwrite and `ret2dlresolve` techniques).
