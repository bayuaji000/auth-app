const pool = require('../config/database');

class User {
    // Create user
    static async create(email, username, password) {
        const [result] = await pool.query(
            'INSERT INTO users (email, username, password) VALUES (?, ?, ?)',
            [email, username, password]
        );
        return result.insertId;
    }

    // Find by email
    static async findByEmail(email) {
        const [rows] = await pool.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );
        return rows[0];
    }

    // Find by ID
    static async findById(id) {
        const [rows] = await pool.query(
            'SELECT id, email, username, created_at FROM users WHERE id = ?',
            [id]
        );
        return rows[0];
    }

    // Update password
    static async updatePassword(id, password) {
        await pool.query(
            'UPDATE users SET password = ? WHERE id = ?',
            [password, id]
        );
    }
}

module.exports = User;
