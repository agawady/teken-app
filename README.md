# Teken App (Web, Samsung/Android & Apple/iOS)

- **Web & PWA**: https://agawady.github.io/teken-app/
- **GitHub Repo**: https://github.com/agawady/teken-app

## Central Drawing Examples (`templates.json`)
All drawing examples live in `templates.json`. When you update `templates.json` on `main`, GitHub Pages publishes the update automatically, and the **Web**, **Android (Samsung)**, and **iOS (Apple)** apps fetch the latest templates from `https://agawady.github.io/teken-app/templates.json` on startup (with `guides.js` as an offline fallback).

## Testing on Mobile
- **Instant on Samsung & Apple**: Open https://agawady.github.io/teken-app/ in Chrome (Samsung) or Safari (iPhone/iPad) and choose **Add to Home Screen / Install app**.
- **Samsung / Android APK**: Download the `TekenApp-Android-APK` artifact from the **Actions** tab in GitHub and install `app-debug.apk`.
- **Apple App Store (iOS)**: Download `TekenApp-iOS-Project` from **Actions** (or run `npm install && npm run prepare:www && npx cap add ios && npx cap open ios` on a Mac), sign with your Apple Developer account in Xcode, and upload to App Store Connect.
