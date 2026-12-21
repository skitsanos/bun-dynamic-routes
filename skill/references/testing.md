# Validation

The authoritative matrix is [docs/verification.md](../assets/docs/verification.md). Run from the application root:

```sh
bun --version
bun install --frozen-lockfile
bun run verify
```

This checks strict TypeScript, type-aware lint, root JSON, real source-server behavior and compiled execution. Tests create isolated applications, use ephemeral ports and clean up only owned temporary directories. Await asynchronous assertions, including `.resolves`, `.rejects` and `.toThrow()` on async functions. No exact runtime comparison, route generator or native manifest check is required.

The scripts use [bun check --no-script](https://bun.com/docs/runtime/check) and [bun lint --no-script --type-aware --max-warnings=0](https://bun.com/docs/lint). Keep `--no-script` to avoid invoking the package's `check` and `lint` scripts again. Bun supplies the checker and linter. Keep `@types/bun` for declarations and `types: ["bun"]` in tsconfig so projects without explicit Bun imports still resolve globals.

Keep the import rules in `bunfig.toml`. `bun run lint` also checks root JSON syntax and duplicate keys through an in-memory Bun build. Use `bun run lint:fix` for native lint fixes and review the diff. Automatic formatting is disabled. [bun fmt](https://bun.com/docs/format) rewrites files by default. Use `bun fmt --check` to preview differences only when requested. Keep both out of verification.

When startup fails, inspect the harness diagnostic: elapsed/deadline, mode, command, working directory, PID, exit/signal state, and the bounded stdout/stderr tail. The harness stops timed-out children and drains their output before reporting. Its source/compiled regressions cover explicit exit, signal termination, and hanging initialization. Investigate a startup timeout before attributing it to a Bun upgrade.

Use `bun run test:hurl` when Hurl is installed and `bun run test:docker` for Docker work. Exercise the browser for frontend changes. A green typecheck is not HTTP/WebSocket proof. CI tests current Bun on Linux/macOS and the Linux Docker layer; do not claim Windows or remote deployment was tested unless it was.

From the installed skill directory, run `bun scripts/validate-template.ts`. It checks manifest integrity, copies the exported repository to a disposable directory, installs frozen dependencies and runs verify. Hurl runs when available; `RUN_DOCKER_TESTS=1` adds Docker. Existing caller uploads and random_file fixtures are preserved and checked. The validator does not upgrade Bun or enforce a version.

Source-repository maintainers first run skill:sync and skill:check; these compare the installed content with canonical source. The manifest's source revision may be marked dirty before a commit; hashes identify the actual exported working-tree contents.
