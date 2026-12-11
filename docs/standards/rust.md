# Rust Standards

Load this guide when changing or reviewing Rust files. Follow the affected project's local instructions and configuration first.

- Follow the crate's existing edition, feature flags, and supported Rust version.
- Prefer clear ownership and borrowing over unnecessary cloning or complicated lifetime abstraction.
- Library code should return structured errors instead of panicking on expected failures. `unwrap` or `expect` requires a genuine invariant or an application-level justification.
- Avoid `unsafe`. When it is necessary, minimize its scope, document the safety invariant, and expose a safe interface where possible.
- Consider cancellation, timeout, and resource cleanup in asynchronous code. Preserve public API compatibility and document breaking changes.
