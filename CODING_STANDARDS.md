# Coding Standards

## Scope and adoption

This file is a reusable baseline maintained for adoption by other repositories. It does not apply to the management repository or any downstream repository unless that repository explicitly adopts it.

- Copy this file and the relevant `docs/standards/` guides into the adopting repository, preserving their relative paths.
- Load only the language guides relevant to the files being changed or reviewed.
- More specific project instructions and tool configuration take precedence. Record intentional project-specific deviations in the adopting repository.
- Do not reformat unrelated files merely to satisfy this baseline.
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
- Do not add destructive commands, network operations, or external side effects to code or automation without clearly documenting when they run and what confirmation they require.

## Tests and review

- Use the test framework and test layout already present in the affected project.
- Cover behavior through public interfaces where practical. Avoid coupling tests to incidental private implementation details.
- Add a regression test for each bug fix when the project has a relevant automated test suite. The test should fail before the fix and pass after it.
- Never weaken, delete, or rewrite an existing assertion merely to hide a regression.
- Run checks scoped to the affected project and files. Report any check that could not be run.
- Review findings must cite the relevant code and the specific rule or requirement. A style preference is not a hard violation.
- Judgment-based concerns, including code smells, must be identified as such rather than presented as certain defects.

## Language standards

Load only the guides relevant to the files being changed or reviewed:

- TypeScript: `docs/standards/typescript.md`
- JavaScript: `docs/standards/javascript.md`
- Python: `docs/standards/python.md`
- Rust: `docs/standards/rust.md`
- C#: `docs/standards/csharp.md`

Do not load unrelated language guides. If a guide conflicts with the affected project's local instructions or tool configuration, follow the more specific project convention and record intentional local deviations.

## Project checks

- Discover the adopting repository's existing package scripts, build configuration, test commands, hooks, and CI workflows.
- Run checks relevant to the changed files and report any check that could not be run.
- Do not introduce a new formatter, linter, test framework, or CI system merely because it is common for the language.
- Document project-specific commands in the adopting repository's `AGENTS.md`, `CONTRIBUTING.md`, or equivalent contributor documentation.
- A documentation-only change does not require unrelated language test suites.
