# Contributor and agent guide

## Project standard

Treat this repository as a production-quality, long-lived software project.
Prefer maintainable, explicit solutions over clever abstractions. Make the
smallest change that fully satisfies the current task, and explain meaningful
tradeoffs when they exist.

Do not implement multiple major features in one task. If a request is too
large for a focused review, divide it into milestones and recommend the next
one.

## Stable foundation

The React build, webOS packaging, and LG TV deployment pipeline are stable.
Never modify any of the following unless the current task explicitly requires
it:

- Build or package scripts
- Vite configuration
- webOS metadata or assets
- Deployment commands or documentation
- Application identity or version

Preserve compatibility with React, TypeScript, Vite, and the LG webOS CLI.
Keep the project compiling after every change. At minimum, run the relevant
checks before handing work back:

```sh
npm run lint
npm run build
```

Run `npm run package` when a task affects the packaged application or its
assets.

## Git workflow

- Never recommend committing directly to `main`.
- Use one short-lived feature branch per feature or focused task.
- Keep commits small, cohesive, and reviewable.
- Recommend a Conventional Commit message for every completed task.
- Do not mix unrelated cleanup into feature work.
- Never merge into `main` automatically unless the current task explicitly
  instructs you to do so.

When a feature is complete:

1. Ensure the project builds.
2. Ensure webOS packaging succeeds.
3. Recommend a Conventional Commit message.
4. Commit the changes on the feature branch.
5. Push the feature branch.
6. Open a GitHub pull request containing:
   - A concise summary
   - Testing performed
   - Deployment impact
7. Wait for human review before merging.

When opening a pull request:

- Use a descriptive Conventional Commit title.
- Use the Conventional Commit message as the pull request title so squash
  merges produce clean commit history without manual editing.
- Include `Closes #<issue-number>` in the description so the linked issue
  closes automatically after merge.
- Recommend a squash merge.
- Use the pull request's Conventional Commit title as the final commit message
  on `main`, rather than GitHub's default merge commit message.

## Architecture

Follow the dependency boundaries described in `ARCHITECTURE.md`.

- Business and domain logic belongs in `services/`.
- Network transport and endpoint code belongs in `api/`.
- Components should focus on presentation whenever practical.
- Pages compose components and connect them to application behavior.
- Hooks contain reusable React-specific coordination.
- Shared state belongs in `store/` only when local state is insufficient.
- Shared runtime-free contracts belong in `types/`.

Use composition over inheritance. Introduce dependencies and abstractions only
when a concrete requirement justifies them.

## React and TypeScript

- Keep TypeScript strict and avoid `any`.
- Prefer descriptive types, small functions, and focused components.
- Model invalid states out of the type system where practical.
- Avoid duplicated logic and global mutable state.
- Keep side effects out of presentation components.
- Preserve accessible semantic HTML alongside TV-specific behavior.

## TV interaction

This is a TV application. Never assume that a mouse, pointer, touch screen, or
physical keyboard is available.

Every interactive workflow must support:

- Up
- Down
- Left
- Right
- Enter/OK
- Back

Use the shared focus-management primitives. Focus must always be visible,
predictable, and recoverable. New screens must define their initial focus and
graceful Back behavior. Validate important interaction changes on an LG TV
when possible.

## Task handoff

After completing a task:

1. Summarize what changed.
2. Report the checks that were run.
3. Note any tradeoffs or known limitations.
4. Recommend one Conventional Commit message.
5. Recommend the next logical milestone.
