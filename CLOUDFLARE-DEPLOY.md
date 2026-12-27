# GS22 Options Scanner — Password-Protected Deployment

This branch is a separate deployment copy. The existing `main` branch and its GitHub Pages site are unchanged.

## Cloudflare Pages setup

1. In Cloudflare, open **Workers & Pages → Create application → Pages → Connect to Git**.
2. Select `GS22TRADEX/GS22-Crypto-Options-Scanner`.
3. Set the **Production branch** to `password-protected`.
4. Use **no build command** and set the **Build output directory** to `.` (repository root).
5. Create the Pages project.
6. Open **Settings → Variables and Secrets** and add an encrypted/secret variable:
   - Name: `SCANNER_PASSWORD`
   - Value: choose your private audience password
   Add it for the Production environment, then redeploy.

The `functions/_middleware.js` file challenges every request before the scanner HTML or its assets are served. The password is not stored in GitHub or in the browser source.

## Important

- Do not put the password in a URL, HTML file, JavaScript file, or public repository.
- Use HTTPS (Cloudflare Pages provides it).
- Browser Basic Authentication may remember the password until the browser session is closed.
- The scanner's original code is unchanged on this branch; only the Cloudflare Pages middleware and this deployment note are added.
