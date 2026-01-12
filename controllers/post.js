const Connection = require('../connection');

async function AddPost(req,res){

    const con = await Connection();

    try {
        const { user_id,caption } = req.body;
        const img = req.file ? req.file.filename : null;

        const sql = `
            insert into posts ( author_user_id,caption,media_url ) values (?,?,?)
        `;

        const [result] = await con.execute(sql,[
           user_id,
           caption,
           img 
        ]);

        if(result.affectedRows > 0){
            return res.json({message:"post create",status:true,output:{result}})
        }

    } catch (error) {
        console.error("AddPost error",error);
        return res.json({message:error.message,status:false});
    }
}

async function GetPost(req, res) {
    const con = await Connection();
  
    try {
      const [result] = await con.execute(`
        SELECT 
          posts.post_id,  
          posts.author_user_id,
          posts.caption,
          posts.media_url,
          users.profile_pic,
          users.username
        FROM posts
        JOIN users ON posts.author_user_id = users.user_id
      `);
  
      if (result.length > 0) {
        return res.json({
          message: "fetch posts",
          status: true,
          output: { result }
        });
      } else {
        return res.json({
          message: "no post found",
          status: true,
          output: []
        });
      }
    } catch (error) {
      console.error("GetPost error", error);
      return res.json({ message: error.message, status: false });
    }
}
  

async function ProfilePostUser(req,res){

  const con = await Connection();

  try {
      const { user_id } = req.body;

      const sql = `
        SELECT 
          posts.post_id,  
          posts.author_user_id,
          posts.caption,
          posts.media_url,
          posts.created_at,
          users.profile_pic,
          users.username
        FROM posts
        JOIN users ON posts.author_user_id = users.user_id where users.user_id = ? order by posts.post_id desc
      `;

      const [result] = await con.execute(sql,[
        user_id
      ]);

      return res.json({message:"fetch user post",status:true,output:{result}});
      
  } catch (error) {
      console.error("Userpost error",error);
      return res.json({message:error.message,status:false});
  }
}

async function Abc(req,res){
  const con = await Connection();
  const { user_id } = req.body;
  try {
    const [result] = await con.execute(
      "SELECT follower_id, following_id FROM follow WHERE follower_id = ?",
      [user_id]
    );
    return res.json({ status: true, output: result });
  } catch (err) {
    console.error(err);
    return res.json({ status: false, message: err.message });
  }
}


module.exports = {
    AddPost,GetPost,ProfilePostUser,Abc
}