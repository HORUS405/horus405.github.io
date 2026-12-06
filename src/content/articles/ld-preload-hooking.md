# LD_PRELOAD Function Hooking: Intercepting Runtime Library Calls on Linux

> [!IMPORTANT]
> **Verified Publication Record** — Originally published on `horus405.github.io/posts/LD_PRELOAD-Hooking/` (`2026-08-31`). Conducted in an authorized academic Linux laboratory environment.

## 1. Problem Statement

During a university systems assignment, our professor presented a constrained reverse-engineering and systems programming task: take a compiled Linux ELF executable that validates a hardcoded password and allow a user to authenticate using an arbitrary, user-defined password — **under the strict rule that modifying or patching the binary on disk is prohibited**.

Traditional binary patching alters instructions or `.rodata` bytes directly inside the ELF file. Because static modification was disallowed, the challenge required altering program behavior purely at **runtime** within the process address space.

## 2. Background and Prerequisites

When a dynamically linked ELF binary invokes standard C library functions such as `strcmp()`, `printf()`, or `malloc()`, the call is resolved at runtime by the Linux dynamic linker/loader (`ld-linux-x86-64.so.2`) via the **Procedure Linkage Table (PLT)** and **Global Offset Table (GOT)**.

The dynamic linker honors the `LD_PRELOAD` environment variable:
- Shared objects (`.so`) specified in `LD_PRELOAD` are mapped into the process address space **before** `libc.so.6`.
- During symbol resolution, the dynamic linker binds external symbol references (such as `strcmp`) to the first matching exported symbol in the search order.
- Using `dlsym(RTLD_NEXT, "strcmp")`, our interposed function can still locate and invoke the genuine `libc` implementation when needed.

## 3. Lab Setup

| Component | Specification |
| :--- | :--- |
| **Operating System** | Ubuntu Linux x86_64 (WSL2 / Local Lab) |
| **Compiler** | `gcc` with `-shared -fPIC` and `-ldl` |
| **Target Binary** | Dynamically linked ELF64 password verifier (`target`) |
| **Interposition Library** | `hook.so` exporting custom `strcmp()` |
| **Launcher Utility** | Custom C wrapper setting `NEW_PASSWORD` and `LD_PRELOAD` before `execl()` |

## 4. Methodology

Instead of modifying the target ELF on disk:
1. Identify the library call responsible for credential verification (`strcmp(const char *a, const char *b)`).
2. Implement a shared library (`hook.c`) that exports an identical `strcmp` signature.
3. Inside the hooked `strcmp`, resolve the original `libc` `strcmp` pointer via `dlsym(RTLD_NEXT, "strcmp")`.
4. Read the user-supplied override password from the `NEW_PASSWORD` environment variable and return `0` (match) whenever the input matches `NEW_PASSWORD`.
5. Build a dedicated C launcher binary that configures the environment and executes the target via `execl()`.

## 5. Implementation and Technical Artifacts

### 5.1 Target Password Verifier (`target.c`)

To verify the interposition behavior deterministically, the following target program checks user input against a secret string stored inside `.rodata`:

```c
#include <stdio.h>
#include <string.h>

int main(void)
{
    char input[100];

    printf("Password: ");
    scanf("%99s", input);

    if (strcmp(input, "SECRET_WE_DONT_KNOW") == 0)
        puts("Access granted");
    else
        puts("Access denied");

    return 0;
}
```

### 5.2 Shared Library Interposition (`hook.c`)

```c
#define _GNU_SOURCE
#include <dlfcn.h>
#include <stdlib.h>
#include <string.h>

typedef int (*strcmp_t)(const char *, const char *);

int strcmp(const char *a, const char *b)
{
    static strcmp_t real_strcmp = NULL;

    if (real_strcmp == NULL) {
        real_strcmp = (strcmp_t)dlsym(RTLD_NEXT, "strcmp");
    }

    const char *new_password = getenv("NEW_PASSWORD");

    if (new_password != NULL &&
        real_strcmp(a, new_password) == 0) {
        return 0;
    }

    return real_strcmp(a, b);
}
```

Compiled into a position-independent shared object linked against `libdl`:

```bash
gcc -shared -fPIC hook.c -o hook.so -ldl
```

### 5.3 Process Launcher (`launcher.c`)

To automate execution without manual shell environment exports, the launcher accepts `<target-program> <new-password>`, resolves the working directory for `hook.so`, populates `NEW_PASSWORD` and `LD_PRELOAD`, and replaces the process image via `execl()`:

```c
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <string.h>

int main(int argc, char *argv[])
{
    if (argc != 3) {
        fprintf(stderr,
                "Usage: %s <target-program> <new-password>\n",
                argv[0]);
        return 1;
    }

    const char *target = argv[1];
    const char *new_password = argv[2];

    char preload_path[4096];

    if (getcwd(preload_path, sizeof(preload_path)) == NULL) {
        perror("getcwd");
        return 1;
    }

    size_t len = strlen(preload_path);

    if (len + strlen("/hook.so") + 1 >= sizeof(preload_path)) {
        fprintf(stderr, "Path too long\n");
        return 1;
    }

    strcat(preload_path, "/hook.so");

    /* Pass the password to the hook */
    if (setenv("NEW_PASSWORD", new_password, 1) != 0) {
        perror("setenv NEW_PASSWORD");
        return 1;
    }

    /* Load our shared library */
    if (setenv("LD_PRELOAD", preload_path, 1) != 0) {
        perror("setenv LD_PRELOAD");
        return 1;
    }

    /* Run the target */
    execl(target, target, NULL);

    perror("execl");
    return 1;
}
```

## 6. Observations

- Running `./target` directly rejects any input other than `SECRET_WE_DONT_KNOW`.
- Running `./launcher ./target HORUS_NEW_PASS` causes `ld.so` to map `hook.so` ahead of `libc.so.6`.
- The SHA-256 hash of `./target` on disk remains completely unchanged ($H(\text{target}_{\text{before}}) = H(\text{target}_{\text{after}})$), satisfying the zero-patching constraint.

## 7. Root-Cause Analysis

Dynamic symbol resolution in ELF executables relies on lazy or immediate binding through the GOT. Unless a binary is statically linked (`-static`), compiled with inlined string comparisons, or running in `AT_SECURE` mode (such as `setuid`/`setgid` binaries where `ld.so` ignores unprivileged `LD_PRELOAD` paths), user-space processes trust the dynamic loader environment inherited from their parent process.

> [!WARNING]
> **Security Boundary Note** — `LD_PRELOAD` is intentionally ignored by the GNU dynamic linker when the effective UID differs from the real UID (`setuid` binaries), unless the library resides in trusted system directories with restricted permissions.

## 8. Limitations

1. **Statically Linked Binaries**: Executables compiled with `-static` do not invoke `ld.so` or use PLT/GOT symbol resolution.
2. **Inlined Comparisons**: Compiler optimizations (`-O2` / `-O3` or `__builtin_strcmp`) or custom byte-by-byte loops bypass external `strcmp` calls.
3. **Side Effects**: Other library routines within the same process that call `strcmp()` could be affected if `NEW_PASSWORD` collides with internal string checks.

## 9. Lessons Learned

- Understanding the boundary between the ELF binary and the dynamic loader (`ld.so`) unlocks powerful runtime instrumentation techniques used in both debugging tools (such as `faketime` or heap profilers) and reverse engineering.
- Forwarding non-matching calls via `dlsym(RTLD_NEXT, ...)` is essential to keep the rest of the program stable.

## 10. References & Further Reading

- `man 8 ld.so` — Linux dynamic linker/loader documentation.
- `man 3 dlsym` — Dynamic symbol lookup (`RTLD_NEXT`).
- Original Post: `https://horus405.github.io/posts/LD_PRELOAD-Hooking/`
