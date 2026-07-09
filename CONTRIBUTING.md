# Contributing

This repository is maintained as a production-quality LG webOS application.
Keep changes focused, reviewable, and compatible with React, TypeScript, Vite,
and the LG webOS CLI.

## Branch workflow

`main` should always remain stable, buildable, and deployable. Do not commit
feature work directly to `main`. Create a short-lived branch using one of these
patterns:

- `feature/<short-name>` for product capabilities
- `fix/<short-name>` for defect corrections
- `docs/<short-name>` for documentation-only work

Use lowercase, hyphen-separated names that describe one focused change, such
as `feature/login-screen` or `fix/player-back-navigation`.

Use pull requests for all feature work. Keep each branch scoped to one feature,
fix, or documentation task so it can be reviewed and reverted independently.
Wait for human review before merging.

## Stable deployment boundary

The build, packaging, deployment, and webOS configuration are stable and
verified on an LG TV. Do not modify them unless the current task explicitly
requires it.

This includes:

- Vite and TypeScript build configuration
- npm build, package, and install scripts
- `appinfo.json` and webOS assets
- LG webOS CLI packaging behavior
- Device deployment commands and behavior

Any required change to this boundary must be called out in the pull request,
tested through packaging, and validated on an LG TV when practical.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/) so history
communicates the purpose of each change. Write a concise imperative summary
using the most accurate type.

Examples:

```text
feat: add login screen
fix: restore focus navigation
docs: update deployment guide
refactor: simplify playback service
```

Keep commits cohesive. Do not combine unrelated refactoring, formatting, or
cleanup with feature work.

## Development expectations

- Prefer small, incremental changes.
- Keep TypeScript strict and avoid `any`.
- Put business logic in `services/` and networking in `api/`.
- Keep React components focused on presentation whenever practical.
- Preserve remote-first interaction using Up, Down, Left, Right, Enter/OK, and
  Back.
- Never assume mouse or touch input is available.
- Do not commit secrets, credentials, tokens, cookies, or sensitive captured
  request data.

## Testing

Before opening a pull request, run:

```sh
npm run lint
npm run build
npm run package
```

Deploy and test on a physical LG TV when a change affects:

- User interface or focus presentation
- Remote navigation or Back behavior
- Playback
- Application lifecycle or other webOS behavior
- Build, packaging, installation, or platform configuration

Document relevant manual scenarios and target-device details in the pull
request.

## Pull requests

Every pull request should include:

- A concise summary of the change and important tradeoffs
- Automated and manual testing performed
- Screenshots or video when the UI changed
- Deployment impact, including an explicit statement when there is none

Confirm that the branch is focused, the project remains buildable, and no
sensitive information is included. Do not merge until the required human
review is complete.
