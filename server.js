const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const express = require("express");
const multer = require("multer");

const app = express();
const port = Number(process.env.PORT) || 3000;
const dataDirectory = path.join(__dirname, "data");
const uploadDirectory = path.join(__dirname, "uploads");
const metadataFile = path.join(dataDirectory, "gallery.json");

fs.mkdirSync(dataDirectory, { recursive: true });
fs.mkdirSync(uploadDirectory, { recursive: true });

function readPhotos() {
  if (!fs.existsSync(metadataFile)) return [];
  const photos = JSON.parse(fs.readFileSync(metadataFile, "utf8"));
  return photos.sort((a, b) => b.createdAt - a.createdAt);
}

function writePhotos(photos) {
  fs.writeFileSync(metadataFile, JSON.stringify(photos, null, 2));
}

const upload = multer({
  storage: multer.diskStorage({
    destination: uploadDirectory,
    filename: (request, file, callback) => {
      const extension = path.extname(file.originalname).toLowerCase();
      callback(null, `${Date.now()}-${crypto.randomBytes(8).toString("hex")}${extension}`);
    }
  }),
  limits: { fileSize: 10 * 1024 * 1024, files: 20 },
  fileFilter: (request, file, callback) => {
    callback(null, /^image\/(jpeg|png|gif|webp|avif)$/.test(file.mimetype));
  }
});

function requireAdmin(request, response, next) {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  if (!username || !password) {
    return response.status(503).send("Gallery administration is not configured.");
  }

  const authorization = request.headers.authorization || "";
  const encoded = authorization.startsWith("Basic ") ? authorization.slice(6) : "";
  let credentials = "";
  try {
    credentials = Buffer.from(encoded, "base64").toString("utf8");
  } catch {
    credentials = "";
  }
  const separator = credentials.indexOf(":");
  const suppliedUsername = separator >= 0 ? credentials.slice(0, separator) : "";
  const suppliedPassword = separator >= 0 ? credentials.slice(separator + 1) : "";
  function matchesSecret(supplied, configured) {
    const suppliedBuffer = Buffer.from(supplied);
    const configuredBuffer = Buffer.from(configured);
    return suppliedBuffer.length === configuredBuffer.length &&
      crypto.timingSafeEqual(suppliedBuffer, configuredBuffer);
  }
  const usernameMatch = matchesSecret(suppliedUsername, username);
  const passwordMatch = matchesSecret(suppliedPassword, password);
  if (usernameMatch && passwordMatch) return next();

  response.set("WWW-Authenticate", 'Basic realm="Linda Mwananchi Gallery Admin"');
  response.status(401).send("Authentication required.");
}

app.use(express.json());
app.use("/uploads", express.static(uploadDirectory, {
  maxAge: "1h",
  immutable: true
}));
app.use("/assets", express.static(path.join(__dirname, "assets")));
app.get("/", (request, response) => response.sendFile(path.join(__dirname, "index.html")));
app.get("/index.html", (request, response) => response.sendFile(path.join(__dirname, "index.html")));
app.get("/style.css", (request, response) => response.sendFile(path.join(__dirname, "style.css")));
app.get("/script.js", (request, response) => response.sendFile(path.join(__dirname, "script.js")));

app.get("/api/gallery/photos", (request, response) => {
  response.json(readPhotos());
});

app.get("/admin/gallery", requireAdmin, (request, response) => {
  response.sendFile(path.join(__dirname, "admin-gallery.html"));
});

app.post("/api/admin/gallery/photos", requireAdmin, upload.array("photos", 20), (request, response) => {
  if (!request.files || !request.files.length) {
    return response.status(400).json({ error: "Select at least one image." });
  }

  const photos = readPhotos();
  const added = request.files.map(file => {
    const photo = {
      id: crypto.randomUUID(),
      name: path.parse(file.originalname).name,
      url: `/uploads/${encodeURIComponent(file.filename)}`,
      createdAt: Date.now()
    };
    photos.push(photo);
    return photo;
  });
  writePhotos(photos);
  response.status(201).json({ photos: added });
});

app.delete("/api/admin/gallery/photos/:id", requireAdmin, (request, response) => {
  const photos = readPhotos();
  const photo = photos.find(item => item.id === request.params.id);
  if (!photo) return response.status(404).json({ error: "Photo not found." });

  const fileName = path.basename(photo.url);
  const filePath = path.join(uploadDirectory, fileName);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  writePhotos(photos.filter(item => item.id !== photo.id));
  response.status(204).end();
});

app.listen(port, () => {
  console.log(`Linda Mwananchi is running at http://localhost:${port}`);
});
