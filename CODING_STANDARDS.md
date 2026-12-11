# Coding Standards

## Scope and precedence

These standards apply to changes made in this repository, including local customizations under `OpenSpec/` and `mattpocock/`.

- Read and follow the nearest `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, and project configuration before editing.
- Within an imported subtree, preserve the upstream project's conventions and existing local style. This file supplies repository-wide defaults, not a reason to rewrite upstream code.
- Keep intentional deviations from upstream small and explain them in the commit message.
- Never reformat an imported tree or an unrelated file merely to satisfy a preference.
- Treat formatter, linter, type-checker, and compiler configuration as the source of truth for mechanical style. Do not repeat tool-enforced findings in review.

## Change discipline

- Make the smallest coherent change that satisfies the request. Avoid unrelated refactors, cleanup, formatting, and dependency updates.
- Follow existing module boundaries and naming. Do not introduce a new abstraction for a single obvious operation or a speculative future requirement.
- Preserve public behavior and compatibility unless the requested change explicitly alters them.
- Prefer existing dependencies and utilities. Justify any new dependency in terms of the problem it solves and its maintenance cost.
- Do not edit generated files when the source generator should be changed instead. Record and run the relevant generation step when required.

## Correctness and safety

- Validate untrusted input at the system boundary. Static types alone do not validate runtime data.
- Propagate or handle errors deliberately. Never silently swallow an exception and continue with invalid state.
- Keep user-facing messages separate from internal diagnostics and sensitive data.
- Never commit credentials, tokens, private keys, or personal information. Do not print them in logs, tests, examples, or handoff documents.
- Make resource ownership and cleanup explicit for files, processes, subscriptions, network operations, and asynchronous work.
- Do not add destructive commands, network operations, or external side effects to a skill without clearly documenting when they run and what confirmation they require.

## Skills and documentation

- Keep `SKILL.md` frontmatter valid and preserve the distinction between user-invoked and model-invoked skills.
- Describe actual behavior, prerequisites, output artifacts, and stopping conditions. Never invent commands, options, paths, or capabilities.
- Keep instructions concise and operational. Put detailed reference material behind a clear pointer instead of duplicating it.
- When changing a skill's behavior, update its references, documentation, manifests, and routers where the nearest project instructions require it.
- Examples must be safe to run in the stated context. Clearly label placeholders and destructive operations.

## Tests and review

- Use the test framework and test layout already present in the affected project.
- Cover behavior through public interfaces where practical. Avoid coupling tests to incidental private implementation details.
- Add a regression test for each bug fix when the project has a relevant automated test suite. The test should fail before the fix and pass after it.
- Never weaken, delete, or rewrite an existing assertion merely to hide a regression.
- Run checks scoped to the affected project and files. Report any check that could not be run.
- Review findings must cite the relevant code and the specific rule or requirement. A style preference is not a hard violation.
- Judgment-based concerns, including code smells, must be identified as such rather than presented as certain defects.

## TypeScript

- Follow the package's configured module system and supported runtime. Do not mix module systems without an interoperability requirement.
- Preserve strict TypeScript checking. Avoid new `any`, unchecked assertions, and non-null assertions unless a local invariant justifies them.
- Treat external or untrusted data as unknown until it has been validated or narrowed safely.
- Handle promises deliberately. Avoid unhandled floating promises and consider cancellation, timeout, and cleanup for external operations.
- Keep public types and API contracts stable unless the requested change includes a deliberate breaking change.

## JavaScript

- Use the language features supported by the project's configured runtime and follow its existing module convention.
- Use JSDoc or equivalent documentation at public boundaries when it clarifies otherwise invisible data shapes or contracts.
- Validate runtime input rather than assuming that JavaScript callers satisfy an undocumented shape.
- Use existing promise, error-handling, and resource-cleanup conventions. Do not introduce a second style without a concrete reason.

## Python

- Follow the project's supported Python versions, dependency declarations, and lock-file workflow.
- Add useful type annotations at public interfaces and complex internal boundaries, consistent with the surrounding code.
- Do not use mutable default arguments. Use context managers for resources and catch specific exceptions.
- Prefer `pathlib` for new filesystem code when consistent with the project.
- Do not treat type annotations as runtime validation for external data.

## Rust

- Follow the crate's existing edition, feature flags, and supported Rust version.
- Prefer clear ownership and borrowing over unnecessary cloning or complicated lifetime abstraction.
- Library code should return structured errors instead of panicking on expected failures. `unwrap` or `expect` requires a genuine invariant or an application-level justification.
- Avoid `unsafe`. When it is necessary, minimize its scope, document the safety invariant, and expose a safe interface where possible.
- Consider cancellation, timeout, and resource cleanup in asynchronous code. Preserve public API compatibility and document breaking changes.

## C#

- Follow the solution's target frameworks, nullable settings, `.editorconfig`, and analyzer configuration.
- Preserve nullable annotations and avoid suppressing warnings without a documented invariant.
- Do not block asynchronous code with `.Result` or `.Wait()`. Propagate cancellation according to the surrounding API convention.
- Release resources through the existing disposal patterns, including `IDisposable` and `IAsyncDisposable` where applicable.
- Choose dependency-injection lifetimes deliberately and avoid capturing shorter-lived services in longer-lived objects.
- Use the solution's established test framework and assertion style.

## Project checks

Run only the checks relevant to the change, from the indicated directory.

### `OpenSpec/`

For code changes, use the upstream CI checks when dependencies are available:

```bash
pnpm build
pnpm test
pnpm exec tsc --noEmit
pnpm lint
```

Tests may depend on build output. Follow `OpenSpec/CONTRIBUTING.md` for changesets and other contribution-specific requirements.

### `mattpocock/`

After changing any `SKILL.md` frontmatter:

```bash
npm run check-frontmatter
```

After changing plugin version metadata:

```bash
npm run check-plugin-version
```

After changing either Claude plugin manifest, run the following when the Claude CLI is available:

```bash
claude plugin validate . --strict
```

A documentation-only change outside an upstream project does not require unrelated language test suites.
