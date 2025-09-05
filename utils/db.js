import mysql from "mysql2/promise";

export async function connectDB() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",      // change to your MySQL username
    password: "",       // change to your MySQL password
    database: "schooldb",
  });
  return connection;
}
