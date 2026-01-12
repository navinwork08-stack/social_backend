const Connection = require('../connection');
const bcrypt = require('bcrypt');

async function Register(req,res){
    const con = await Connection();

    try {
        const {username,email,password,fullname,bio,Website} = req.body;
        const pic = req.file ? req.file.filename : null;

        const hashedPassword = await bcrypt.hash(password,10);

        const sql = `
            insert into users(username,email,password_hash,full_name,bio,profile_pic,website) values(?,?,?,?,?,?,?)
        `;

        const [insert] = await con.execute(sql,[
            username,
            email,
            hashedPassword,
            fullname,
            bio,
            pic,
            Website
        ]);

        if(insert.affectedRows > 0){
            return res.json({message:"user registered successfully!", status:true});
        }

    } catch (error) {
        console.error("Register Error:", error); // <-- log the actual error
        return res.status(500).json({ message: error.message, status: false });
    }
}


async function GetRegisterUser(req, res) {
    const con = await Connection();

    if (!con) { // safe check
        return res.status(500).json({ message: "Database connection failed", status: false });
    }

    try {
        const [result] = await con.execute('SELECT * FROM users');

        if (result.length > 0) {
            return res.json({ message: "user fetch", status: true, output: { result } });
        } else {
            return res.json({ message: "no users found", status: true, output: [] });
        }
    } catch (error) {
        console.error("Register Error:", error);
        return res.status(500).json({ message: error.message, status: false });
    }
}

async function UpdateUser(req,res){
    const con = await Connection();
    try {
        const { username, bio, user_id } = req.body;
        const img = req.file ? req.file.filename : null;

        await con.execute(
          "UPDATE users SET username=?, bio=?, profile_pic=? WHERE user_id=?",
          [username, bio, img, user_id]
        );

        // Return updated user
        const [rows] = await con.execute(
          "SELECT user_id, username, bio, profile_pic FROM users WHERE user_id=?",
          [user_id]
        );

        return res.json(rows[0]);  // ✅ send updated row
    } catch (error) {
        console.error("update user error", error);
        return res.status(500).json({message:error.message,status:false});
    }
}



module.exports = {
    Register,GetRegisterUser,UpdateUser
}