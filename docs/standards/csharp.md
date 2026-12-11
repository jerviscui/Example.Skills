# C# Standards

Load this guide when changing or reviewing C# files. Follow the affected project's local instructions and configuration first.

- Follow the solution's target frameworks, nullable settings, `.editorconfig`, and analyzer configuration.
- Preserve nullable annotations and avoid suppressing warnings without a documented invariant.
- Do not block asynchronous code with `.Result` or `.Wait()`. Propagate cancellation according to the surrounding API convention.
- Release resources through the existing disposal patterns, including `IDisposable` and `IAsyncDisposable` where applicable.
- Choose dependency-injection lifetimes deliberately and avoid capturing shorter-lived services in longer-lived objects.
- Use the solution's established test framework and assertion style.
