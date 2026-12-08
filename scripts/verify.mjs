// Checks the WKD key matches contact.asc, the policy exists, and the key isn't close to expiring.
import { readKey } from 'openpgp';
import { readFileSync, existsSync } from 'node:fs';
const DOMAIN = 'mail.zurai02.is-a.dev';
const HASH = 'dj3498u4hyyarh35rkjfnghbjxug6b19';
const FPR = 'b17d327d6ff375ea6f69beca1faba434c713365d';
const base = `.well-known/openpgpkey/${DOMAIN}`;
const fail = (m) => { console.error('::error::' + m); process.exitCode = 1; };
if (!existsSync(`${base}/policy`)) fail('policy file missing');
const armored = await readKey({ armoredKey: readFileSync('contact.asc', 'utf8') });
const binary = await readKey({ binaryKey: readFileSync(`${base}/hu/${HASH}`) });
if (armored.getFingerprint() !== FPR) fail('contact.asc fingerprint changed: ' + armored.getFingerprint());
if (binary.getFingerprint() !== FPR) fail('WKD key fingerprint changed: ' + binary.getFingerprint());
if (binary.isPrivate() || armored.isPrivate()) fail('private key material committed!');
const exp = await binary.getExpirationTime();
const days = Math.round((exp - Date.now()) / 864e5);
if (days < 0) fail('key expired on ' + exp.toISOString());
else if (days < 60) console.log(`::warning::key expires in ${days} days (${exp.toISOString()}) - extend it and re-export`);
console.log(`OK ${FPR} expires ${exp.toISOString()} (${days} days)`);
