const assert = require('assert');
const { execFileSync } = require('child_process');
const { X509Certificate } = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');
const Addon = require('./main');

const DOMAIN = 'example.local';

const run = async () => {
	const userDataPath = fs.mkdtempSync(path.join(os.tmpdir(), 'local-mkcert-'));
	const certsDir = path.join(userDataPath, 'run', 'router', 'nginx', 'certs');
	const certPath = path.join(certsDir, `${DOMAIN}.crt`);
	const notifications = [];
	let siteStarted;

	fs.mkdirSync(certsDir, { recursive: true });
	writeSelfSignedCert(certsDir);

	new Addon({
		environment: { userDataPath },
		hooks: { addAction: (name, callback) => (siteStarted = callback) },
		notifier: { notify: (notification) => notifications.push(notification) },
	});

	await siteStarted({ domain: DOMAIN });
	const cert = new X509Certificate(fs.readFileSync(certPath));
	assert(cert.issuer.includes('mkcert development CA'), 'self-signed cert is replaced');
	assert(cert.subjectAltName.includes(`*.${DOMAIN}`), 'wildcard covers multisite subdomains');

	const { mtimeMs } = fs.statSync(certPath);
	await siteStarted({ domain: DOMAIN });
	assert.strictEqual(fs.statSync(certPath).mtimeMs, mtimeMs, 'valid mkcert cert is left alone');
	assert.deepStrictEqual(notifications, []);

	fs.rmSync(userDataPath, { recursive: true });
	console.log('ok');
};

const writeSelfSignedCert = (certsDir) =>
	execFileSync(
		'openssl',
		[
			'req',
			'-x509',
			'-newkey',
			'rsa:2048',
			'-nodes',
			'-days',
			'1',
			'-subj',
			`/CN=${DOMAIN}`,
			'-keyout',
			path.join(certsDir, `${DOMAIN}.key`),
			'-out',
			path.join(certsDir, `${DOMAIN}.crt`),
		],
		{ stdio: 'ignore' }
	);

run();
