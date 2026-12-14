# mkcert SSL for Local

Local creates a separate self-signed certificate per site, which you have to trust per site. This add-on signs the certificate with your own mkcert CA on every site start. You trust that CA once, after which every site is trusted.

macOS only. Tested with Local 10.2.0.

## Install

1. `brew install mkcert` (if you use Firefox, also `brew install nss`).
2. `mkcert -install`. Asks for your password and marks the CA as trusted in your keychain.
3. Download `local-mkcert-x.y.z.tgz` from [Releases](https://github.com/YvetteNikolov/local-mkcert/releases).
4. Local: Add-ons > Installed > Install from disk, pick the downloaded `.tgz`.
5. Click Enable & relaunch on "mkcert SSL".

## Usage

- Existing sites: start once (or stop and start if already running). The certificate is then replaced.
- New sites: works automatically.
- Certificates are valid for just over two years and are renewed on the next start from 30 days before expiry.
- Each certificate covers `<domain>` and `*.<domain>`, so multisite subdomains too.

## Good to know

- Local still shows the site as untrusted in the SSL block. Ignore it, don't click Trust.
- Still seeing a warning in an open tab? Reload the tab or restart your browser.
- Notice "No trusted certificate for ...": mkcert was not found. Do steps 1 and 2.
- PHP and Node don't read the keychain. For Node: `export NODE_EXTRA_CA_CERTS="$(mkcert -CAROOT)/rootCA.pem"`.
- Never share `rootCA-key.pem` (in `mkcert -CAROOT`). Anyone with that key can create certificates your Mac trusts.

## Uninstall

Disable the add-on in Local. Existing certificates keep working. `mkcert -uninstall` removes the CA from your keychain.
