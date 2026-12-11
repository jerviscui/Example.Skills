# JavaScript Standards

Load this guide when changing or reviewing JavaScript files. Follow the affected project's local instructions and configuration first.

- Use the language features supported by the project's configured runtime and follow its existing module convention.
- Use JSDoc or equivalent documentation at public boundaries when it clarifies otherwise invisible data shapes or contracts.
- Validate runtime input rather than assuming that JavaScript callers satisfy an undocumented shape.
- Use existing promise, error-handling, and resource-cleanup conventions. Do not introduce a second style without a concrete reason.
