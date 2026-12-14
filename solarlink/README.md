# Solarlink Energy website
Run: open `index.html`, or `python3 -m http.server 8000` and visit http://localhost:8000.

## Publish with GitHub Pages and `solarlink.online`
1. Create a GitHub repository and push the **contents of this folder** so `index.html`, `assets/`, `css/`, `js/`, and `.github/workflows/pages.yml` are at the repository root.
2. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
3. In **Settings → Pages → Custom domain**, enter `solarlink.online` and save. GitHub recommends verifying ownership of the domain in your account settings first.
4. At the domain registrar, after saving the custom domain in GitHub, configure these DNS records:
   - `A` record for `@` to `185.199.108.153`
   - `A` record for `@` to `185.199.109.153`
   - `A` record for `@` to `185.199.110.153`
   - `A` record for `@` to `185.199.111.153`
   - `CNAME` record for `www` to `<your-GitHub-username>.github.io`
5. Wait for DNS to update, then enable **Enforce HTTPS** in **Settings → Pages**.

The workflow in `.github/workflows/pages.yml` deploys the site on pushes to the `main` branch. If the repository uses a different default branch, update the workflow branch to match. For GitHub Actions publishing, set the custom domain in repository settings; a `CNAME` file is not required.

## Add your media to assets/
- `sky.mp4`: licensed footage of a blue sky with moving white clouds and solar panels along the bottom (static camera, seamless loop, 1080p, ideally under 8 MB). **Clouds do not move until this is added.**
- The hero uses a built-in solar-panel graphic until the background video starts or if it cannot play.
- `about.jpg`, `dc-cables.jpg`, `ac-cables.jpg`, `connectors.jpg`, `mc4.jpg`, `protection.jpg`, `acdb-dcdb.jpg`, `earthing.jpg`, `mounting.jpg`, `accessories.jpg`, `residential.jpg`, `commercial.jpg`, `ground.jpg`

Missing images show a styled graphic instead.

## Before launch
Confirm the service, process and capability wording matches what you offer. Fonts load from Google Fonts.
