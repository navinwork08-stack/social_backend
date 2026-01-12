const Connection = require('../connection')

async function CountPost(req,res){
    
    const con = await Connection();

    try {

        const { author_user_id } = req.body;

        const sql = `
            select * from posts where author_user_id = ?
        `;

        const [result] = await con.execute(sql,[
            author_user_id
        ]);

        const count = result.length;

        return res.json({message:"post counts",status:true,output:result,count:count});
    } catch (error) {
        console.error("error countpost",error);
        return res.json({message:error.message,status:false});
    }
}

async function CountFollower(req,res){

    const con = await Connection();

    try {

        const { following_id } = req.body;

        const sql = `
            SELECT 
                u.user_id,
                u.username,
                u.profile_pic
            FROM followers f
            JOIN users u ON f.follower_id = u.user_id
            WHERE f.following_id = ?
        `;

        const [result] = await con.execute(sql,[
            following_id
        ]);

        const count = result.length;

        return res.json({message:"follower list",status:true,output:result,count:count});
    } catch (error) {
        console.error("error countfollower",error);
        return res.json({message:error.message,status:false})
    }
}

async function GetFollowingList(req, res) {
    const con = await Connection();
    try {
      const { user_id } = req.body;  // this is the logged-in user
  
      const sql = `
        SELECT 
          u.user_id,
          u.username,
          u.profile_pic
        FROM followers f
        JOIN users u ON f.following_id = u.user_id
        WHERE f.follower_id = ?
      `;
  
      const [result] = await con.execute(sql, [user_id]);

      const count = result.length;
  
      return res.json({
        status: true,
        message: "Following list fetched successfully",
        following: result,
        count:count
      });
  
    } catch (error) {
      console.error("GetFollowingList Error:", error);
      return res.json({
        status: false,
        message: error.message
      });
    }
}


async function SearchProfile(req, res) {
  const con = await Connection();

  try {
    // Make sure user_id is actually received
    const { user_id } = req.body;

    if (!user_id) {
      return res.status(400).json({ message: "user_id is required", status: false });
    }

    console.log("Received user_id:", user_id);

    const sql = `SELECT * FROM users WHERE user_id = ?`;
    const [result] = await con.execute(sql, [user_id]);

    console.log("Result:", result);

    return res.json({ message: "fetch search user", status: true, output: result });
  } catch (error) {
    console.error("SearchProfile Error", error);
    return res.status(500).json({ message: error.message, status: false });
  }
}


module.exports = {
    CountPost,CountFollower,GetFollowingList,SearchProfile
}