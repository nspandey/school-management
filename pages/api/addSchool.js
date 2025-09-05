import multer from "multer";
import { connectDB } from "../../utils/db";

export const config = {
  api: {
    bodyParser: false, // 🔑 Required for file upload
  },
};

// ✅ Multer setup
const storage = multer.diskStorage({
  destination: "./public/schoolImages",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

function runMiddleware(req, res, fn) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) return reject(result);
      return resolve(result);
    });
  });
}

export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      // 🔑 Run multer middleware
      await runMiddleware(req, res, upload.single("image"));

      // 🔑 After multer, form-data fields are in req.body and file in req.file
      const { name, address, city, state, contact, email_id } = req.body;
      const image = req.file ? `/schoolImages/${req.file.filename}` : null;

      const db = await connectDB();
      await db.execute(
        "INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [name, address, city, state, contact, image, email_id]
      );

      res.status(200).json({ message: "School added successfully!" });
    } catch (err) {
      console.error("Upload error:", err);
      res.status(500).json({ error: "Error adding school" });
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
