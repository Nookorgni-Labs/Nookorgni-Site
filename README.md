# Nookorgni Labs website

Static site for Nookorgni Labs and its apps. No build step, no dependencies, no cookies, no analytics.

## Pages

| URL | File | What it is |
| --- | --- | --- |
| `/` | `index.html` | Nookorgni Labs home with both apps |
| `/notch` | `notch.html` | Nookorgni Notch product page and download |
| `/scribe` | `scribe.html` | Nookorgni Scribe product page and download |
| `/privacy` | `privacy.html` | Privacy for both apps and this website |

Other files: `styles.css` and `script.js` (the only CSS and JS), `assets/` (logos, app icons, favicons, share images), `downloads/` (the app DMGs), `vercel.json` (clean URLs, security headers, download headers).

## Deploy

1. Push this folder to a GitHub repository.
2. In Vercel, import the repository. Framework Preset: Other. Leave Build Command and Output Directory empty.
3. Deploy, then add your domain under Settings, Domains.

## Releasing a new version of an app

1. Replace the DMG in `downloads/` (keep the file name so links stay the same).
2. Run `shasum -a 256 downloads/<file>.dmg` and put the result in that app's page, in the SHA-256 row.
3. Update the version number on the product page, the home page tile and `privacy.html`, plus the file size.
4. Commit and push. Vercel redeploys automatically.

Current releases: Nookorgni Notch 1.3.3 (`Nookorgni_Notch.dmg`) and Nookorgni Scribe 1.0 (`Nookorgni_Scribe.dmg`).

## Before launch

- Change `og:image` in each page to a full URL once the domain is chosen, for example `https://yourdomain.com/assets/og-notch.png`, so link previews work everywhere.
- Add a contact method (email or GitHub issues link) to the footer and the privacy page.
- When an app is signed with a Developer ID and notarized, update its first-launch FAQ entry.
