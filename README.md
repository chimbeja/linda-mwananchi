# Linda Mwananchi Kilifi County

## Deploy to Netlify from GitHub

The public website is a static site. In Netlify, choose **Add new site → Import an existing project**, connect the GitHub repository, and select the branch you want to deploy (usually `main`). Netlify reads `netlify.toml`, runs `npm run build`, and publishes `dist/`. After the first deployment, pushes to the selected production branch deploy automatically; pull requests can receive deploy previews.

To check the production build locally, run:

```powershell
npm run build
```

The Netlify build publishes the public page and its local image/video assets. The Express gallery administration API is not included: Netlify's static hosting does not run `server.js` or provide persistent local disk storage. Keep using the Express server below for gallery uploads, or migrate that API and its storage to a hosted service before exposing administration on Netlify.

## Run with the Express backend

1. Install Node.js.
2. Run `npm install`.
3. Set a gallery admin username and password.
4. Start the site:

```powershell
$env:ADMIN_USERNAME="your-admin-name"
$env:ADMIN_PASSWORD="your-long-password"
npm start
```

Open `http://localhost:3000` for the public site and `http://localhost:3000/admin/gallery` to upload or remove photos.

Uploaded photos are stored in `uploads/`, and gallery metadata is stored in `data/gallery.json`. Use a persistent disk when deploying.
