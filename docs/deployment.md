# LG TV deployment

The build and deployment pipeline is stable. Change it only when a task
explicitly requires deployment work.

## Install Node.js

Install Node.js 20 or newer from [nodejs.org](https://nodejs.org/) or through a
version manager. Confirm Node and npm are available:

```sh
node --version
npm --version
```

Install the project dependencies:

```sh
npm install
```

## Run locally

Start the Vite development server:

```sh
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`. Local
development uses the browser; packaging is not required.

## Install the webOS CLI

Install LG's current webOS CLI and verify it:

```sh
npm install --global @webos-tools/cli
ares -V
```

Do not use the deprecated webOS TV CLI.

## Enable Developer Mode

1. Install **Developer Mode** from the LG Content Store.
2. Open it and sign in with an LG developer account.
3. Enable **Dev Mode Status** and allow the TV to restart.
4. Reopen Developer Mode and enable **Key Server**.
5. Note the TV IP address and the case-sensitive passphrase.

The TV and development computer must be on the same network. Developer Mode
expires; extend the session before its remaining time reaches zero.

## Register the TV and retrieve its key

Register a device named `tv`, replacing `TV_IP_ADDRESS`:

```sh
ares-setup-device --add tv --info "host=TV_IP_ADDRESS" --info "port=9922" --info "username=prisoner"
ares-setup-device --default tv
```

With Key Server enabled on the TV, retrieve the device key:

```sh
ares-novacom --device tv --getkey
```

Enter the passphrase shown in the Developer Mode app. Verify connectivity:

```sh
ares-device --device tv --system-info
```

## Build and package

Create the production Vite build and webOS package:

```sh
npm run package
```

This runs the production build, copies `public/appinfo.json` and required assets
into `dist/`, and creates:

```text
artifacts/com.marquee.app.marquee_1.0.0_all.ipk
```

Vite performs JavaScript optimization. The webOS CLI packages `dist/` with
`--no-minify` to avoid processing modern bundled JavaScript a second time.

## Install and launch

Install the current package on the default configured device:

```sh
npm run install:tv
```

Launch the application:

```sh
ares-launch --device tv com.marquee.app.marquee
```

Inspect a running development build:

```sh
ares-inspect --device tv --app com.marquee.app.marquee
```

## Common troubleshooting

### The TV is unavailable

- Confirm the TV and computer are on the same network.
- Confirm Developer Mode is active and its session has not expired.
- Confirm Key Server is enabled.
- Check the saved target with `ares-setup-device --list`.

### Device authentication fails

Enable Key Server again and rerun:

```sh
ares-novacom --device tv --getkey
```

Use the current passphrase exactly as displayed.

### The package cannot be found

Run `npm run package` and confirm the expected `.ipk` exists under
`artifacts/`. If the application version changes, keep `package.json`,
`public/appinfo.json`, and the `install:tv` package filename aligned.

### Packaging reports a minification error

Use the existing `npm run package` script. Vite already minifies the bundle,
and the configured `ares-package --no-minify` flag prevents the webOS CLI from
re-minifying it.

### The application launches to a blank screen

- Confirm `dist/index.html` references assets with relative `./assets/` paths.
- Confirm `appinfo.json` is at the root of `dist/`.
- Use `ares-inspect` to review runtime errors.
