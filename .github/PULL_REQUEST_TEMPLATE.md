## Summary

Describe the change, its purpose, and any important design tradeoffs.

## Testing

List automated checks and manual validation performed.

- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] Remote navigation tested when interaction changed
- [ ] Tested on an LG TV when platform behavior changed

## Screenshots

Required for UI changes. Add before/after images or write “Not applicable.”

## Deployment impact

Does this change build scripts, packaging, deployment, `appinfo.json`, or other
webOS configuration?

- [ ] No deployment impact
- [ ] Deployment impact is described below and was explicitly required

Details:

## Checklist

- [ ] The change is focused and does not include unrelated work.
- [ ] TypeScript remains strict and no `any` was introduced.
- [ ] Business logic is in services and networking is in API modules.
- [ ] Interactive behavior supports directional input, Enter/OK, and Back.
- [ ] No secrets, tokens, credentials, or sensitive captured data were added.
- [ ] Documentation was updated where necessary.
- [ ] A Conventional Commit message is used.
