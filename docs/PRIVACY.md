# Privacy and safe sharing

This repository was written as a separate public package. Its examples use fictional entity IDs. It contains no live household export, address, network inventory, camera footage, alarm code, pairing certificate, notification recipient, device identifier or presence history.

The custom card reads only configured entities already available to the signed-in HA frontend. It makes no analytics, donation, cloud, panel or external network requests. It uses HA's native alarm controls and normal details dialogs. The PayPal link is a voluntary external link, not a tracker loaded by the card.

Never commit `secrets.yaml`, `users.conf`, PKI files, `.storage`, backups, private mappings, full logs or screenshots with sensitive labels. `.gitignore` is a convenience, not a secret scanner or a substitute for review. If a credential leaks, rotate/revoke it; merely deleting a file does not remove Git history.

Repository ownership and contribution history show GitHub account identities. External donation providers may display a recipient's public/payment profile. No email address is needed in this repository's donation configuration.
