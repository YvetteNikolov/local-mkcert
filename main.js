const { execFile } = require('child_process');
const { X509Certificate } = require('crypto');
const fs = require('fs');
const path = require('path');
const { promisify } = require('util');

const MKCERT_PATHS = ['/opt/homebrew/bin/mkcert', '/usr/local/bin/mkcert'];
const MKCERT_ISSUER = 'mkcert development CA';
const RENEW_BEFORE_MS = 30 * 24 * 60 * 60 * 1000;

// Local instantiates add-ons with `new`, which an arrow function can't satisfy.
module.exports = class {
	constructor({ environment, hooks, notifier }) {
		const certsDir = path.join(environment.userDataPath, 'run', 'router', 'nginx', 'certs');

		// Local awaits this hook and restarts the router right after, so the new cert is served on this same start.
		hooks.addAction('siteStarted', (site) => ensureCert(site.domain, certsDir, notifier));
	}
};

// Never throws: Local aborts the site start when a hook rejects.
const ensureCert = async (domain, certsDir, notifier) => {
	const certPath = path.join(certsDir, `${domain}.crt`);

	try {
		if (isValidMkcertCert(certPath)) {
			return;
		}

		await promisify(execFile)(findMkcert(), [
			'-cert-file',
			certPath,
			'-key-file',
			path.join(certsDir, `${domain}.key`),
			domain,
			`*.${domain}`,
		]);
	} catch (error) {
		notifier.notify({
			title: 'mkcert',
			message: `No trusted certificate for ${domain}: ${error.message}`,
		});
	}
};

const isValidMkcertCert = (certPath) => {
	if (!fs.existsSync(certPath)) {
		return false;
	}

	const cert = new X509Certificate(fs.readFileSync(certPath));

	return cert.issuer.includes(MKCERT_ISSUER) && Date.parse(cert.validTo) - Date.now() > RENEW_BEFORE_MS;
};

// Absolute paths because Local, started from Finder, has no Homebrew on its PATH.
const findMkcert = () => {
	const mkcert = MKCERT_PATHS.find((candidate) => fs.existsSync(candidate));

	if (!mkcert) {
		throw new Error('mkcert not found, run `brew install mkcert && mkcert -install`');
	}

	return mkcert;
};
