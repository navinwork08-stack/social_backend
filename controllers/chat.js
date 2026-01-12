const Connection = require('../connection')

async function GetUser(req,res){
    
    const con = await Connection();

    try {
        const sql = `
            select * from users
        `;

        const [result] = await con.execute(sql);

        return res.json({message:"fetch user",status:true,output:result});

    } catch (error) {
        console.error("GetUser Error",error);
        return res.json({message:error.message,status:false});
    }
}


async function SendMsg(req,res){

    const con = await Connection();

    try {
        const { sender_id, receiver_id, text_content } = req.body;
        const img = req.file ? req.file.filename : null;

        const sql = `
            insert into messages ( sender_id,receiver_id,text_content,media_url ) values ( ?, ?, ?, ? )
        `;

        const [result] = await con.execute(sql,[
            sender_id,
            receiver_id,
            text_content || null,
            img || null
        ]);

        return res.json({message:"message sent",status:true,output:result});

    } catch (error) {
        console.error("SendMsg Error",error);
        return res.json({message:error.message,status:false});
    }
}


async function ShowMsg(req, res) {
    const con = await Connection();

    try {
        // Make sure req.body exists
        if (!req.body) {
            return res.status(400).json({ message: "Request body is missing", status: false });
        }

        const { sender, receiver } = req.body;

        console.log("Request body:", req.body);
        console.log("Sender ID:", sender, "Receiver ID:", receiver);
                                    
        // Validate IDs
        if (sender === undefined || receiver === undefined) {
            return res.status(400).json({ message: "sender_id or receiver is missing", status: false });
        }

        // Execute query safely
        const [result] = await con.execute(
            `SELECT * FROM messages
             WHERE (sender_id = ? AND receiver_id = ?)
                OR (sender_id = ? AND receiver_id = ?)
             ORDER BY created_at ASC`,
            [sender, receiver, receiver, sender]
        );

        return res.json({ message: "Messages fetched successfully", status: true, output: result });

    } catch (error) {
        console.error("Get message error:", error);
        return res.status(500).json({ message: error.message, status: false });
    }
}

async function MessageUser(req, res) {
    const con = await Connection();
    try {
      const { sender } = req.body; // logged-in user_id
  
      const sql = `
        SELECT 
          u.user_id, 
          u.username, 
          u.profile_pic,
          MAX(m.created_at) AS last_message_time
        FROM users u
        JOIN messages m 
          ON (u.user_id = m.sender_id OR u.user_id = m.receiver_id)
        WHERE ? IN (m.sender_id, m.receiver_id)
          AND u.user_id != ?
        GROUP BY u.user_id, u.username, u.profile_pic
        ORDER BY last_message_time DESC
      `;
        
      const [result] = await con.execute(sql, [sender, sender]);

      return res.json({ message: "fetch user", status: true, output: result });
    } catch (error) {
      console.error("MessageUser error:", error);
      return res.status(500).json({ message: error.message, status: false });
    }
  }
  



module.exports = {
    GetUser,SendMsg,ShowMsg,MessageUser
}