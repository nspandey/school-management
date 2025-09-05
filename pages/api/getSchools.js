import { connectDB } from "../../utils/db";

export default async function handler(req, res) {
  try {
    const db = await connectDB();
    const { search = "", page = 1, limit = 6 } = req.query;

    const offset = (parseInt(page) - 1) * parseInt(limit);
    const searchQuery = `%${search}%`;

    const [rows] = await db.execute(
      `SELECT * FROM schools 
       WHERE name LIKE ? OR city LIKE ? OR state LIKE ?
       ORDER BY id DESC
       LIMIT ? OFFSET ?`,
      [searchQuery, searchQuery, searchQuery, parseInt(limit), offset]
    );

    // Count total matching rows for pagination
    const [countRows] = await db.execute(
      `SELECT COUNT(*) as count FROM schools
       WHERE name LIKE ? OR city LIKE ? OR state LIKE ?`,
      [searchQuery, searchQuery, searchQuery]
    );
    const total = countRows[0].count;

    res.status(200).json({ schools: rows, total });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error fetching schools" });
  }
}
