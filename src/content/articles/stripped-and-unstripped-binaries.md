# Stripped vs. Unstripped ELF Binaries: Locating `main()` Without Symbol Tables

> [!IMPORTANT]
> **Verified Publication Record** — Originally published on `horus405.github.io/posts/Stripped-and-Unstripped-Binaries/` (`2023-07-01`, Bilingual Arabic/English Binary Exploitation Fundamentals Series).

## 1. Problem Statement

When reversing or exploiting compiled C binaries on Linux, one of the first steps is inspecting `main()` and tracing user-controlled functions. However, production binaries and CTF challenges are frequently compiled as **stripped binaries** (`gcc -s` or `strip --strip-all`), removing the `.symtab` symbol table and debugging metadata.

When opened in GDB or a disassembler, a stripped binary reports `No debugging symbols found`, and `disassemble main` fails. How do we reliably locate `main()` and reconstruct program structure in a stripped ELF executable?

## 2. Background: Unstripped vs. Stripped Binaries

| Attribute | Unstripped Binary (`gcc code.c -o code`) | Stripped Binary (`gcc code.c -o code -s`) |
| :--- | :--- | :--- |
| **`.symtab` Section** | Present (contains function & global variable names) | Removed |
| **`file` Output** | `ELF 64-bit LSB executable ... not stripped` | `ELF 64-bit LSB executable ... stripped` |
| **GDB `info functions`** | Lists `main`, helper functions, and PLT stubs | Lists only dynamic `.dynsym` / `@plt` imports |
| **Binary Size** | Larger due to symbol and debug sections | Compact; internal symbol names erased |

> [!NOTE]
> Stripping a dynamically linked binary removes `.symtab` (internal symbols like `main`), but **cannot** remove `.dynsym` (dynamic symbols imported from `libc.so.6`, such as `__libc_start_main`, `puts`, `printf`, or `scanf`), because `ld.so` needs them at runtime.

## 3. Lab Setup

Compile two identical programs — one unstripped and one stripped — to compare their ELF metadata and entry point behavior:

```c
#include <stdio.h>

void secret_function(void) {
    puts("Inside secret_function");
}

int main(void) {
    printf("Hello from main!\n");
    secret_function();
    return 0;
}
```

Compile and inspect with `file`:

```bash
gcc lab.c -o lab_unstripped
gcc lab.c -o lab_stripped -s
file lab_unstripped lab_stripped
```

## 4. Methodology: Tracing from `_start` to `__libc_start_main`

Even when every internal symbol name is removed, the kernel still needs to know the first instruction to execute when loading the ELF binary into memory. This address is stored in the ELF header's `e_entry` field (`Entry point address`).

In standard C programs linked against `glibc`:
1. Execution begins at the ELF entry point (`_start`).
2. `_start` aligns the stack, sets up arguments according to the System V AMD64 ABI, and calls `__libc_start_main@plt`.
3. The **first argument** (`RDI` on x86-64, or pushed onto the stack on x86-32) passed to `__libc_start_main` is the exact memory address of `main()`!

```text
int __libc_start_main(
    int (*main) (int, char **, char **), // <-- RDI (1st argument: address of main!)
    int argc,                            // <-- RSI
    char **ubp_av,                       // <-- RDX
    void (*init) (void),                 // <-- RCX
    void (*fini) (void),                 // <-- R8
    void (*rtld_fini) (void),            // <-- R9
    void (*stack_end)
);
```

## 5. Step-by-Step Practical Recovery in GDB

### Step 1: Inspect the Entry Point Address

Run `readelf -h lab_stripped` or `info files` inside GDB:

```bash
$ gdb -q ./lab_stripped
(gdb) info files
Symbols from "./lab_stripped".
Local exec file:
    `./lab_stripped', file type elf64-x86-64.
    Entry point: 0x401050
```

### Step 2: Disassemble `_start` at the Entry Point

Examine instructions starting at `0x401050`:

```x86asm
(gdb) x/15i 0x401050
   0x401050:    endbr64
   0x401054:    xor    ebp, ebp
   0x401056:    mov    r9, rdx
   0x401059:    pop    rsi
   0x40105a:    mov    rdx, rsp
   0x40105d:    and    rsp, 0xfffffffffffffff0
   0x401061:    push   rax
   0x401062:    push   rsp
   0x401063:    xor    r8d, r8d
   0x401066:    xor    ecx, ecx
   0x401068:    lea    rdi, [rip+0xd5]        # 0x401144 <-- Address of main()!
   0x40106f:    call   QWORD PTR [rip+0x2f6b] # __libc_start_main@GLIBC_2.34
   0x401075:    hlt
```

Look at instruction `0x401068`:
`lea rdi, [rip+0xd5]` loads `0x401144` into `RDI` immediately before calling `__libc_start_main`. Therefore, `0x401144` is `main()`!

### Step 3: Set a Breakpoint at `main()`

```bash
(gdb) b *0x401144
Breakpoint 1 at 0x401144
(gdb) run
```

## 6. Root-Cause Analysis & Observations

- `strip` removes `.symtab` and `.strtab`, which are optional section headers used only by linkers and debuggers.
- Program execution relies on **Program Headers (Segments)** (`PT_LOAD`, `PT_DYNAMIC`, `PT_INTERP`) and the ELF header's `e_entry` field, which cannot be stripped without breaking execution.
- In statically linked stripped binaries (`gcc -static -s`), `__libc_start_main` is compiled directly into the binary rather than called via `@plt`, requiring signature matching (FLIRT) or tracing the control flow from `e_entry` into the `init`/`main` wrapper.

## 7. Lessons Learned

- Never rely solely on symbol names (`b main`) when analyzing unknown binaries; always verify `info files` (`e_entry`) and the ABI register state (`RDI`) entering `__libc_start_main`.
- Understanding the System V AMD64 calling convention (`RDI`, `RSI`, `RDX`, `RCX`, `R8`, `R9`) makes recovering function arguments in stripped binaries straightforward.

## 8. References

- Original Arabic & English Write-up: `https://horus405.github.io/posts/Stripped-and-Unstripped-Binaries/`
- System V Application Binary Interface (AMD64 Architecture Processor Supplement).
