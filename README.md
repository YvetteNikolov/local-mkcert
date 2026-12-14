# mkcert SSL voor Local

Local maakt per site een los self-signed certificaat dat je per site moet vertrouwen. Deze add-on ondertekent bij elke site-start het certificaat met je eigen mkcert CA. Die CA vertrouw je één keer, daarna is elke site vertrouwd.

Alleen macOS. Getest met Local 10.2.0.

## Installeren

1. `brew install mkcert` (gebruik je Firefox, dan ook `brew install nss`).
2. `mkcert -install`. Vraagt je wachtwoord en zet de CA als vertrouwd in je keychain.
3. Local: Add-ons > Installed > Install from disk, kies `local-mkcert-1.0.0.tgz`.
4. Klik bij "mkcert SSL" op Enable & relaunch.

## Gebruiken

- Bestaande sites: één keer starten (of stoppen en starten als ze al draaien). Het certificaat wordt dan vervangen.
- Nieuwe sites: gaat vanzelf.
- Certificaten gelden ruim twee jaar en worden vanaf 30 dagen voor de vervaldatum vernieuwd bij de volgende start.
- Elk certificaat dekt `<domein>` en `*.<domein>`, dus ook subdomeinen van een multisite.

## Goed om te weten

- Local toont de site in het SSL-blok nog als niet vertrouwd. Negeren, niet op Trust klikken.
- Zie je in een open tabblad nog een waarschuwing, herlaad de tab of herstart je browser.
- Melding "No trusted certificate for ...": mkcert is niet gevonden. Doe stap 1 en 2.
- PHP en Node lezen de keychain niet. Voor Node: `export NODE_EXTRA_CA_CERTS="$(mkcert -CAROOT)/rootCA.pem"`.
- Deel `rootCA-key.pem` (in `mkcert -CAROOT`) met niemand. Wie die sleutel heeft, kan certificaten maken die jouw Mac vertrouwt.

## Verwijderen

Zet de add-on uit in Local. Bestaande certificaten blijven werken. `mkcert -uninstall` haalt de CA uit je keychain.
