# Install Marquee on an LG webOS TV

Marquee is an unofficial app that loads the official Marquee website in a
TV-friendly webOS package. It is not published or supported by Marquee.

## Requirements

- An LG webOS TV
- An LG developer account
- A computer on the same network as the TV
- Node.js and npm (installation steps are below)
- The Marquee `.ipk` file (download steps are below)

An `.ipk` file is the webOS app installer, similar to an `.exe` on Windows or
a `.dmg` on a Mac. Keep the file somewhere easy to find, such as Downloads.

## 1. Install Node.js

Node.js lets the computer run LG's TV installation tools. You do not need to
know how to program to use it. npm is installed automatically with Node.js.

1. Go to [nodejs.org](https://nodejs.org/).
2. Download the version marked **LTS** (long-term support).
3. Open the downloaded installer and accept its default options.

Next, open a command window:

- On Windows, open the Start menu, search for **PowerShell**, and open it.
- On macOS, open **Terminal** from Applications > Utilities.

Copy and paste these commands one at a time. Each should print a version
number:

```sh
node --version
npm --version
```

If either command is not found, close and reopen the command window. If it is
still not found, reinstall the Node.js LTS version.

## 2. Install the webOS CLI

The webOS CLI is LG's set of command-line tools for connecting to the TV.
Copy and paste this command into the same command window, then press Enter:

```sh
npm install -g @webos-tools/cli
```

Confirm that it installed successfully:

```sh
ares -V
```

## 3. Download Marquee

These commands download the newest Marquee package from the repository's
latest GitHub release and save it in Downloads as `marquee-webos.ipk`.

On Windows PowerShell:

```powershell
cd $HOME\Downloads
curl.exe -L https://github.com/ageldean/marquee-webos/releases/latest/download/marquee-webos.ipk -o marquee-webos.ipk
```

On macOS Terminal:

```sh
cd ~/Downloads
curl -L https://github.com/ageldean/marquee-webos/releases/latest/download/marquee-webos.ipk -o marquee-webos.ipk
```

## 4. Enable Developer Mode on the TV

1. Install **Developer Mode** from the LG Content Store.
2. Open it and sign in with the LG developer account.
3. Enable **Dev Mode Status** and allow the TV to restart if prompted.
4. Reopen Developer Mode and enable **Key Server**.
5. Note the TV's IP address and the passphrase shown in the app.

Developer Mode sessions expire. Check the remaining session time in the TV app
and extend it before it reaches zero.

## 5. Add the TV

Replace `TV_IP_ADDRESS` with the address shown in Developer Mode. This guide
names the device `my-tv`. Do not add spaces to the IP address.

For example, if the TV shows `192.168.1.50`, replace `TV_IP_ADDRESS` with
`192.168.1.50`, then paste the completed command into the command window:

```sh
ares-setup-device --add my-tv --info "host=TV_IP_ADDRESS" --info "port=9922" --info "username=prisoner"
```

Retrieve the TV's key, then enter the case-sensitive passphrase shown on the
TV when prompted. The passphrase will not appear while you type; this is
normal. Press Enter when finished.

```sh
ares-novacom --device my-tv --getkey
```

## 6. Install and launch Marquee

Return to the Downloads folder if the command window is not already there:

On Windows PowerShell:

```powershell
cd $HOME\Downloads
```

On macOS Terminal:

```sh
cd ~/Downloads
```

Install the downloaded package:

```sh
ares-install --device my-tv ./marquee-webos.ipk
```

Launch Marquee using its app ID:

```sh
ares-launch --device my-tv com.marquee.app.marquee
```

## Update or uninstall

To update, repeat the download command to get the latest release, then install
it over the existing app:

```sh
ares-install --device my-tv ./marquee-webos.ipk
```

To uninstall:

```sh
ares-install --device my-tv --remove com.marquee.app.marquee
```

## Troubleshooting

### The TV's IP address changed

Update the saved device, using the new address from Developer Mode:

```sh
ares-setup-device --modify my-tv --info "host=NEW_TV_IP_ADDRESS"
```

Then retrieve the key again if the connection is not authorized.

### The connection times out

Confirm the TV and computer are on the same network, the TV is awake,
Developer Mode is active, and Key Server is enabled. Port `9922` must not be
blocked by network isolation or a firewall.

### The device name is missing

List configured devices:

```sh
ares-setup-device --list
```

If `my-tv` is absent, repeat the add-device and get-key steps. If you used a
different name, substitute that name in every `--device` argument.

### The Developer Mode session expired

Open Developer Mode on the TV, sign in again, enable **Dev Mode Status**, and
extend the session. After any restart, reopen the app and enable **Key Server**.

### Key retrieval or authentication fails

Make sure Key Server is enabled, then retry with the current passphrase exactly
as displayed:

```sh
ares-novacom --device my-tv --getkey
```

If it still fails, confirm the saved IP address with
`ares-setup-device --list`, update it if needed, and retry.
