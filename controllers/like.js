const Connection = require('../connection');

async function LikeAdd(req, res) {
  const con = await Connection();

  try {
    const { post_id, user_id } = req.body;

    // Insert new like
    const [result] = await con.execute(
      "INSERT INTO post_likes (post_id, user_id) VALUES (?, ?)",
      [post_id, user_id]
    );


    return res.json({
      message: "Post liked successfully",
      status: true,
      output: {
        insertId: result.insertId,
        post_id,
        user_id,
      }
    });

  } catch (error) {
    console.error("Like Error:", error);
    return res.status(500).json({
      message: error.message,
      status: false,
      output: null
    });
  }
}

async function RemoveLike(req,res){

    const con = await Connection();

    try {
        const { post_id,user_id } = req.body;

        const sql = `
            delete from post_likes where post_id = ? and user_id = ?
        `;

        const [result] = await con.execute(sql,[
            post_id,
            user_id
        ])

        return res.json({message:"remove liked",status:true,output:{
            post_id,
            user_id
        }})

    } catch (error) {
        console.error("RemoveLike Error:", error);
        return res.status(500).json({
            message: error.message,
            status: false
        });
    }
}

async function GetUserLikes(req, res) {
    const con = await Connection();
    try {
        const sql = `
            SELECT 
                p.post_id,
                p.author_user_id,
                pl.user_id AS liked_by_user
            FROM posts AS p
            LEFT JOIN post_likes AS pl
            ON p.post_id = pl.post_id
        `;

        const [result] = await con.execute(sql);


        return res.json({
            message: "Posts with likes fetched",
            status: true,
            output: result,
        });
    } catch (error) {
        console.error("GetUserLikes Error:", error);
        return res.status(500).json({ message: error.message, status: false });
    }
}


async function GetLikeProfile(req,res){

  const con = await Connection();

    try {
      const { author_user_id } = req.body;
      // author_user_id = whose posts we want
      // viewer_user_id = the user who is viewing (for like info)
  
      const sql = `
        SELECT 
            p.post_id,
            p.author_user_id,
            pl.user_id as liked_by_user
        from posts as p
        left join post_likes as pl
        on p.post_id = pl.post_id where p.author_user_id = ?
      `;
  
      const [result] = await con.execute(sql, [author_user_id]);
  
      return res.json({
        message: "Fetched user posts with like info",
        status: true,
        output: result
      });
  } catch (error) {
      console.error("GetLikeProfile Error:", error);
      return res.status(500).json({ message: error.message, status: false });
  }
}
  

module.exports = {
  LikeAdd,RemoveLike,GetUserLikes,GetLikeProfile
};
