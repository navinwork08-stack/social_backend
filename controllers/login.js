const Connection = require('../connection');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const key = "Navin@12";

async function Login(req, res) {
    const con = await Connection();

    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password required", status: false });
        }

        const [rows] = await con.execute('SELECT * FROM users WHERE email = ?', [email]);
        const user = rows[0];

        if (!user) {
            return res.status(401).json({ message: "User not found", status: false });
        }

        const match = await bcrypt.compare(password, user.password_hash);
        if (!match) {
            return res.status(401).json({ message: "Invalid credentials", status: false });
        }

        const token = jwt.sign({ user }, key);

        return res.json({ message: "User logged in", status: true, user: { user }, token });
    } catch (error) {
        console.error("Login Error:", error);
        return res.status(500).json({ message: error.message, status: false });
    }
}

module.exports = {
    Login
};
