# HackTheBox — PC Machine Walkthrough: gRPC Enumeration, SQLi & Local Port Forwarding

> [!IMPORTANT]
> **Verified Publication Record** — Originally published on `horus405.github.io/posts/PC-Walkthrough/` (`2023-05-30`). Conducted in an authorized HackTheBox lab environment (`10.10.11.214`).

## 1. Problem Statement & Target Profile

`PC` is a Linux machine on HackTheBox that begins with an unconventional attack surface: instead of a traditional HTTP web server on port 80/443, enumeration reveals an exposed **gRPC** service on port `50051`.

| Attribute | Value |
| :--- | :--- |
| **Target Machine** | `PC` (HackTheBox) |
| **Operating System** | Linux |
| **Difficulty** | Easy |
| **Tools Used** | `nmap`, `grpcui`, `sqlmap`, `ssh` (Local Port Forwarding), `linpeas` |

## 2. Enumeration: Discovering gRPC on Port 50051

Scanning all TCP ports with `nmap`:

```bash
nmap -sC -sV -p- 10.10.11.214
```

Only two ports respond:
- **Port 22 (`open`)**: OpenSSH
- **Port 50051 (`open`)**: gRPC endpoint supporting reflection

Using `grpcui` in plain-text mode (`-plaintext`) allows interactive inspection of the reflected Protobuf service methods:

```bash
grpcui -plaintext 10.10.11.214:50051
```

## 3. Methodology: Authenticated gRPC SQL Injection

Inspecting the exposed gRPC methods reveals:
1. `RegisterUser` and `LoginUser` — which return a valid authentication token in the response metadata.
2. `getInfo` — an authenticated method accepting an `id` parameter alongside the `token` header.

Testing the `id` field in `getInfo` reveals a **SQL Injection** vulnerability against the backend SQLite database. Dumping the credentials table extracts user accounts and password hashes, yielding SSH access as `sau`.

## 4. Internal Enumeration & Local Port Forwarding

Inside the machine, inspecting active listening sockets (`ss -tulnp` or `netstat`) reveals an internal service bound exclusively to `127.0.0.1:8000` running **pyLoad**.

Using SSH local port forwarding, we tunnel localhost port `8000` to our workstation:

```bash
ssh -L 8000:127.0.0.1:8000 sau@10.10.11.214
```

## 5. Root-Cause Analysis & Lessons Learned

- **gRPC Reflection in Production**: Enabling server reflection on public gRPC endpoints exposes the complete `.proto` schema, message types, and RPC method signatures without requiring client-side proto files.
- **Parameterized Queries in RPC Backends**: RPC frameworks (gRPC, GraphQL, JSON-RPC) require the same parameterized SQL query discipline as traditional REST endpoints.
- **Internal Service Hardening**: Binding vulnerable services (such as unpatched `pyLoad` instances susceptible to `CVE-2023-0297` pre-auth RCE) to `127.0.0.1` does not protect against local privilege escalation once an unprivileged shell is obtained.

## 6. References

- Original Walkthrough: `https://horus405.github.io/posts/PC-Walkthrough/`
