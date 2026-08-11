import db from "@/lib/db";

const userRepository = {
  async findByUsername(username) {
    const [rows] = await db.query(
      `
      SELECT * 
      FROM users 
      WHERE username = ? 
      LIMIT 1
      `,
      [username]
    );
    return rows[0] || null;
  },

  // Ini fungsi baru untuk mengambil semua data pengguna dari database
  async getAllUsers() {
    const [rows] = await db.query(
      `
      SELECT id, name, username, role 
      FROM users
      ORDER BY role ASC
      `
    );
    return rows;
  }
};

export default userRepository;