const Connection = require('../connection');

async function ParticularUserPost(req,res){
    
    const con = await Connection();

    try {
        const { id } = req.body;

        const sql = `
            select 
                p.post_id,
                p.author_user_id,
                p.caption,
                p.media_url,
                p.created_at,
                u.username,
                u.profile_pic
                
            from posts as p
            join users as u on p.author_user_id = u.user_id where author_user_id = ? 
        `;

        const [result] = await con.execute(sql,[
            id
        ]);

        return res.json({message:"post come",status:true,output:result});

    } catch (error) {
        console.error("error in particular post",error);
        return res.json({message:error.message,status:false});
    }
}


async function PostCountLike(req,res){
    
    const con = await Connection();

    try {
        const { id } = req.body;

        const sql = `
            SELECT 
                p.post_id,
                p.author_user_id,
                pl.user_id as liked_by_user
            from posts as p
            left join post_likes as pl
            on p.post_id = pl.post_id where p.author_user_id = ?
        `;

        const [result] = await con.execute(sql,[
            id
        ]);

        return res.json({message:"like count",status:true,output:result});

    } catch (error) {
        console.error("error in like count",error);
        return res.json({message:error.message,status:false});
    }
}

async function GetFollower_User(req,res){

    const con = await Connection();

    try {
        const { id } = req.query;

        const sql = `
            select * from followers where following_id = ?
        `;

        const [result] = await con.execute(sql,[
            id
        ]);

        const count = result.length;

        return res.json({message:"fetch follower",status:true,output:result,count:count});

    } catch (error) {
        console.error(error);
        return res.json({message:error.message,status:false});
    }
}

async function GetFollowing_User(req,res){

    const con = await Connection();

    try {
        const { id } = req.query;

        const sql = `
            select * from followers where follower_id = ?
        `;

        const [result] = await con.execute(sql,[
            id
        ]);

        const count = result.length;

        return res.json({message:"fetch following",status:true,outut:result,count:count});

    } catch (error) {
        console.error(error);
        return res.json({message:error.message,status:false});
    }
}


module.exports = {
    ParticularUserPost,PostCountLike,GetFollower_User,GetFollowing_User
}