# openpgpkey

[![Verify WKD](https://github.com/zurai02/openpgpkey/actions/workflows/verify.yml/badge.svg)](https://github.com/zurai02/openpgpkey/actions/workflows/verify.yml)

Web Key Directory (WKD, advanced method) for `mail.zurai02.is-a.dev`, served by GitHub Pages at
https://openpgpkey.mail.zurai02.is-a.dev

| | |
|---|---|
| Fingerprint | `B17D 327D 6FF3 75EA 6F69 BECA 1FAB A434 C713 365D` |
| Algorithms | Ed25519 (sign/certify) · Cv25519 (encrypt) |
| Created / expires | 2026-12-04 / 2028-12-03 |
| Armored key | [`contact.asc`](contact.asc) |
| WKD key (binary) | `.well-known/openpgpkey/mail.zurai02.is-a.dev/hu/dj3498u4hyyarh35rkjfnghbjxug6b19` |
| Also on | [keys.openpgp.org](https://keys.openpgp.org/search?q=B17D327D6FF375EA6F69BECA1FABA434C713365D) |

## Look it up

```sh
gpg --auto-key-locate clear,wkd --locate-keys contact@mail.zurai02.is-a.dev
```

## Updating the key (e.g. after extending expiry)

```sh
gpg --export --armor B17D327D6FF375EA6F69BECA1FABA434C713365D > contact.asc
gpg --export B17D327D6FF375EA6F69BECA1FABA434C713365D > .well-known/openpgpkey/mail.zurai02.is-a.dev/hu/dj3498u4hyyarh35rkjfnghbjxug6b19
```

The `Verify WKD` workflow checks both files match, that no private key is committed, that the live site serves the same key, and warns 60 days before expiry.
