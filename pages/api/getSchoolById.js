import { connectDB } from "../../utils/db";

export default async function handler(req, res) {
  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: "School ID required" });
  }

  try {
    const db = await connectDB();
    const [rows] = await db.execute("SELECT * FROM schools WHERE id = ?", [id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: "School not found" });
    }
    res.status(200).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error fetching school details" });
  }
}
