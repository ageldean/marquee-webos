# Deploying to an LG TV

This project runs as a hosted React application during local development and
builds a static webOS application package (`.ipk`) for installation on a TV.

## Prerequisites

- An LG TV running webOS TV 3.0 or later
- An LG developer account
- The **Developer Mode** app installed from the LG Content Store
- The TV and development computer connected to the same network
- Node.js and npm
- The current webOS CLI:

  ```sh
  npm install --global @webos-tools/cli
  ares -V
  ```

The old webOS TV CLI was deprecated in 2024. Use the `@webos-tools/cli`
package, whose commands retain the `ares-*` names. See LG's
[webOS CLI installation guide](https://webostv.developer.lge.com/develop/tools/cli-installation).

## Enable Developer Mode

1. Open the Developer Mode app on the TV.
2. Sign in with the LG developer account.
3. Turn on **Dev Mode Status** and let the TV restart if requested.
4. Reopen the Developer Mode app.
5. Turn on **Key Server**.
6. Note the TV's IP address and the passphrase shown by the app.

Developer Mode sessions expire. The remaining session time is shown in the TV
app; extend it there or with `ares-extend-dev` before it reaches zero.

LG documents the complete device flow in its
[Developer Mode app guide](https://webostv.developer.lge.com/develop/getting-started/developer-mode-app).

## Register the TV

The npm install script uses a device named `tv`. Add that device with the TV's
IP address:

```sh
ares-setup-device --add tv --info "host=TV_IP_ADDRESS" --info "port=9922" --info "username=prisoner"
ares-novacom --device tv --getkey
```

Enter the passphrase displayed by the Developer Mode app when prompted. Confirm
the connection:

```sh
ares-setup-device --list
ares-device --device tv --system-info
```

If the TV's address changes, update the entry with
`ares-setup-device --modify tv`.

## Build and package

Install JavaScript dependencies, then create the webOS package:

```sh
npm install
npm run package
```

This command type-checks the project, lets Vite bundle and minify the production
application in `dist/`, then packages that directory as:

```text
artifacts/com.marquee.app.marquee_1.0.1_all.ipk
```

The webOS metadata and icons live in `public/`. Vite copies them unchanged to
the root of `dist/`, alongside `index.html`, before packaging. The packaging
step uses `ares-package --no-minify`: Vite has already optimized the JavaScript,
and passing its modern bundles through the CLI's legacy minifier can fail or
alter valid output. `ares-package` still validates the application metadata and
creates the `.ipk`; it simply does not process the JavaScript a second time.

## Install and launch

With the registered TV online and Developer Mode enabled:

```sh
npm run install:tv
ares-launch --device tv com.marquee.app.marquee
```

Re-run `npm run package` before installing changes. To inspect the running app:

```sh
ares-inspect --device tv --app com.marquee.app.marquee
```

## Changing application identity

Before distribution, replace `com.marquee.app.marquee` in `public/appinfo.json`
with a reverse-DNS ID owned by the publisher. Keep these three values aligned:

- `version` in `public/appinfo.json`
- `version` in `package.json`
- The package filename in the `install:tv` script

LG treats an application ID as permanent after publication, and installing a
version already present on a device may require incrementing the version.

## Troubleshooting

- **Device unavailable:** Ensure the TV and computer share a network, Developer
  Mode is active, and Key Server is on.
- **Authentication failure:** Run `ares-novacom --device tv --getkey` again
  using the current passphrase.
- **Package not found:** Run `npm run package` and verify the metadata version
  matches the filename used by `npm run install:tv`.
- **Blank screen after launch:** Check that the generated `dist/index.html`
  uses relative `./assets/...` URLs, then inspect the app with `ares-inspect`.
