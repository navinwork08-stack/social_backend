const { count } = require('console');
const Connection = require('../connection');
const path = require('path');

async function CreateStory(req, res) {
    const con = await Connection();

    try {
        const file = req.file ? req.file.filename : null;
        const { user_id } = req.body;

        if (!file) {
            return res.status(400).json({ message: "No file uploaded", status: false });
        }

        // Determine media type
        let media_type;
        if (req.file.mimetype.startsWith("image/")) {
            media_type = "image";
        } else if (req.file.mimetype.startsWith("video/")) {
            media_type = "video";
        } else {
            return res.status(400).json({ message: "Unsupported file type", status: false });
        }

        const media_url = `/storypost/${file}`; // URL for frontend access

        const sql = `
            INSERT INTO stories (user_id, media_type, media_url, expires_at)
            VALUES (?, ?, ?, NOW() + INTERVAL 1 DAY)
        `;

        const [result] = await con.execute(sql, [user_id, media_type, media_url]);

        return res.json({
            message: "Story created successfully",
            status: true,
            output: result,
            media_type,
            media_url
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: error.message, status: false });
    }
}


async function GetStory(req,res){
    
    const con = await Connection();

    try {
        const { user_id } = req.query;

        const sql = `
            select * from stories where user_id = ?
        `;

        const [result] = await con.execute(sql,[
            user_id
        ]);

        return res.json({message:"fetch login user story",status:true,output:result});
    } catch (error) {
        console.error(error);
        return res.json({message:error.message,status:false});
    }
}

async function OtherStory(req, res) {
    const con = await Connection();
  
    try {
      const { user_id } = req.query; // 👈 ID of the logged-in user
  
      const sql = `
        SELECT 
            s.story_id,
            s.media_type,
            s.media_url,
            s.created_at,
            u.user_id,
            u.username,
            u.profile_pic
        FROM stories AS s
        JOIN users AS u 
            ON s.user_id = u.user_id
        JOIN followers AS f 
            ON f.following_id = s.user_id
        WHERE f.follower_id = ? 
            AND s.created_at >= NOW() - INTERVAL 24 HOUR
        ORDER BY s.created_at DESC;
      `;
  
      const [result] = await con.execute(sql, [user_id]);
  
      return res.json({
        message: "Fetched stories of following users",
        status: true,
        output: result
      });
    } catch (error) {
      console.error(error);
      return res.json({ message: "Error fetching stories", status: false });
    }
}


async function ViewStoryUser(req,res){

    const con = await Connection();

    try {
        const { story_id,user_id } = req.body;

        const sql = `
            insert into story_views (story_id,user_id) values (?,?)
        `;

        const [result] = await con.execute(sql,[
            story_id,
            user_id
        ]);

        return res.json({message:"one user view",status:true,output:result});

    } catch (error) {
        console.error(error);
        return res.json({message:"Error fetching count",status:false});
    }
}


async function CountView(req,res){

    const con = await Connection();

    try {
        const { story_id } = req.query;

        const sql= `
            select * from story_views where story_id = ?
        `;

        const [result] = await con.execute(sql,[
            story_id
        ]);

        const count = result.length;

        return res.json({message:"fetch count..",status:true,output:result,count:count});

    } catch (error) {
        console.error(error);
        return res.json({message:"Error in View Count Fetch",status:false});
    }
}


async function UserCount(req,res){
    
    const con = await Connection();

    try {
        const { story_id } = req.body;

        const sql = `
            SELECT 
                u.username,
                u.profile_pic
            FROM 
                users AS u
            JOIN 
                story_views AS sv 
            ON 
                u.user_id = sv.user_id
            WHERE 
                sv.story_id = ?
            ORDER BY 
                sv.viewed_at DESC; 
        `;

        const [result] = await con.execute(sql,[
            story_id
        ]);

        return res.json({message:"user find..",status:true,output:result});

    } catch (error) {
        console.error(error);
        return res.json({message:"Error user find..",status:false});
    }
}

module.exports = {
    CreateStory,GetStory,OtherStory,ViewStoryUser,CountView,UserCount
};