# Gatita 1.0.0

[한국어](./NOTES.ko.md) | **English** | [日本語](./NOTES.ja.md) | [Français](./NOTES.fr.md) | [Deutsch](./NOTES.de.md)

**Official release** · Android 8+

[Download APK](https://github.com/chuaknoel/Gatita-Releases/releases/download/v1.0.0/Gatita-1.0.0.apk) · [Website](https://chuaknoel.github.io/Gatita-Releases/)

If you installed the previous GitHub build, update it with the new APK without uninstalling the app. The signing certificate is unchanged.

Physical device testing is pending. Back up your data before updating. Automatic error reporting is disabled. The QA build stores data separately.

## What changed

- Retrying a failed save no longer creates a duplicate ride. Undoing a ride just after changing groups affects the original group only.
- The default billing period now includes unbilled rides from the previous month. Canceled rides no longer count toward CSV totals.
- History shows 50 rides per page. CSV exports cover the entire selected period. Long names and notes are easier to read on small screens.

## Your records and backups

Gatita keeps your ledger on the device. Sign-in and server sync are unavailable. Marking a payment updates the ledger without transferring money. **Restoring a backup replaces the current ledger.** Back up your records in Settings first. Keep the backup password separately. CSV files are unencrypted.

## Language and error reporting

The app uses the first supported language in your phone’s preferences and falls back to English if none match. You can select any of the five languages above in the app or switch back to automatic selection.

This release does not send automatic error reports.

## Still to test on a phone

Alternating between the app and widget, retrying failed saves, canceling a restore and keeping drafts when rotating the screen.

[About the app](../README.en.md)

## Copyright and credits

© 2026 chuaknoel. All rights reserved.

Third-party artwork and software remain under their respective licenses.

[Third-party notices](../THIRD_PARTY.md)
