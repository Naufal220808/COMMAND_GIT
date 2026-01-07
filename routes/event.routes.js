import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

import {
  addEvent,
  deleteEvent,
  updateEvent,
  findEvent,
} from "../controller/events.controller.js";

const currentfile = fileURLToPath(import.meta.url);
const currentdir = path.dirname(currentfile);
const uploadDir = path.join(currentdir, "../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}
const app = express();
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./uploads");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});
const upload = multer({ storage });

// Event
app.post("/addEvent", upload.single("image"), addEvent);
app.delete("/DeleteEvent", deleteEvent);
app.put("/UpdateEvent/:eventID", upload.single("image"), updateEvent);
app.get("/FindEvent", findEvent);

export default app;