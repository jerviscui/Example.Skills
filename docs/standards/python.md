# Python Standards

Load this guide when changing or reviewing Python files. Follow the affected project's local instructions and configuration first.

- Follow the project's supported Python versions, dependency declarations, and lock-file workflow.
- Add useful type annotations at public interfaces and complex internal boundaries, consistent with the surrounding code.
- Do not use mutable default arguments. Use context managers for resources and catch specific exceptions.
- Prefer `pathlib` for new filesystem code when consistent with the project.
- Do not treat type annotations as runtime validation for external data.
