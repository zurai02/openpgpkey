# openpgpkey

[![Verify WKD](https://github.com/zurai02/openpgpkey/actions/workflows/verify.yml/badge.svg)](https://github.com/zurai02/openpgpkey/actions/workflows/verify.yml)

Web Key Directory (WKD, advanced method) for `mail.zurai02.is-a.dev`, served by GitHub Pages at
https://openpgpkey.mail.zurai02.is-a.dev

## Current key: OpenPGP v6 (RFC 9580)

| | |
|---|---|
| Fingerprint (SHA-256) | `E542 75E9 D8AA 939C 7C33 57FF D1B9 D8B9 BC70 BEA3 6859 F2D0 A571 0EB5 BD5E 8C86` |
| Primary | Ed25519, **certify only** (can be kept offline) |
| Signing subkey | Ed25519 `72F366E66E48DE161317C1DA679AC96A23BA016E281806A0636FC7D2B263AB7C` |
| Encryption subkey | X25519 `613E71DFB435E7A731964B8DF136313201C955075E4FA498FDD1636F702E7C67` |
| Preferences | AES-256 > AES-128 · AEAD OCB > GCM > EAX (SEIPDv2) · SHA-512 > SHA-256 |
| Created / expires | 2026-12-09 / 2028-12-08 |
| Armored key | [`contact.asc`](contact.asc) |
| WKD key (binary) | `.well-known/openpgpkey/mail.zurai02.is-a.dev/hu/dj3498u4hyyarh35rkjfnghbjxug6b19` |

v6 keys have no KDF parameters: X25519 key wrapping is fixed by RFC 9580 (HKDF-SHA256 + AES-128 key wrap), while message encryption uses AES-256 with AEAD.

## Look it up

```sh
sq network wkd search contact@mail.zurai02.is-a.dev
```

## Legacy v4 key

GnuPG 2.4 and older can't parse v6 keys, and keys.openpgp.org doesn't accept them yet. For those, the previous key is still valid:

| | |
|---|---|
| Fingerprint | `B17D 327D 6FF3 75EA 6F69 BECA 1FAB A434 C713 365D` |
| File | [`legacy-v4.asc`](legacy-v4.asc) |
| Also on | [keys.openpgp.org](https://keys.openpgp.org/search?q=B17D327D6FF375EA6F69BECA1FABA434C713365D) |

## Updating the key (e.g. after extending expiry)

```sh
sq cert export --cert E54275E9D8AA939C7C3357FFD1B9D8B9BC70BEA36859F2D0A5710EB5BD5E8C86 > contact.asc
sq cert export --cert E54275E9D8AA939C7C3357FFD1B9D8B9BC70BEA36859F2D0A5710EB5BD5E8C86 --binary > .well-known/openpgpkey/mail.zurai02.is-a.dev/hu/dj3498u4hyyarh35rkjfnghbjxug6b19
```

The `Verify WKD` workflow checks the files match, the key is v6 with a certify-only primary, no private key is committed, the live site serves the same key, and warns 60 days before expiry.
