# Linda Mwananchi Kilifi County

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
