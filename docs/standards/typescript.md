# TypeScript Standards

Load this guide when changing or reviewing TypeScript files. Follow the affected project's local instructions and configuration first.

- Follow the package's configured module system and supported runtime. Do not mix module systems without an interoperability requirement.
- Preserve strict TypeScript checking. Avoid new `any`, unchecked assertions, and non-null assertions unless a local invariant justifies them.
- Treat external or untrusted data as unknown until it has been validated or narrowed safely.
- Handle promises deliberately. Avoid unhandled floating promises and consider cancellation, timeout, and cleanup for external operations.
- Keep public types and API contracts stable unless the requested change includes a deliberate breaking change.
