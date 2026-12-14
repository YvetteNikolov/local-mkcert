# mkcert SSL for Local

Signs every Local site's certificate with your mkcert CA, so you trust it once instead of per site.

macOS only. Tested with Local 10.2.0.

## Install

1. `brew install mkcert` (if you use Firefox, also `brew install nss`).
2. `mkcert -install`. Asks for your password and marks the CA as trusted in your keychain.
3. Download `local-mkcert-x.y.z.tgz` from [Releases](https://github.com/YvetteNikolov/local-mkcert/releases).
4. Local: Add-ons > Installed > Install from disk, pick the downloaded `.tgz`.
5. Click Enable & relaunch on "mkcert SSL".

## Usage

Start a site, or restart it if it's already running. The certificate covers `<domain>` and `*.<domain>` (multisite subdomains) and is renewed on start once it has less than 30 days left.

## Good to know

- Local's SSL panel still says the site isn't trusted. Ignore it, and don't click Trust.
- A "No trusted certificate for ..." notice usually means mkcert isn't installed. Do steps 1 and 2.
- Node doesn't read the keychain: `export NODE_EXTRA_CA_CERTS="$(mkcert -CAROOT)/rootCA.pem"`.
- Never share `rootCA-key.pem` from `mkcert -CAROOT`. Anyone with it can make certificates your Mac trusts.

## Uninstall

Disable the add-on in Local. Existing certificates keep working. `mkcert -uninstall` removes the CA from your keychain.
