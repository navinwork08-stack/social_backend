const Connection = require('../connection');

async function FollowFriend(req,res){

    const con = await Connection();

    try {
        const { follower_id,following_id  } = req.body;

        console.log(follower_id,following_id);

        const sql = `
            insert into followers ( follower_id,following_id ) values (?,?)
        `;

        const [insert] = await con.execute(sql,[
            follower_id,
            following_id 
        ]);
        console.log(insert);

        return res.json({message:"followed friend",status:true,output:{insert}});
    } catch (error) {
        console.error("Follow Friend Error:", error); // <-- log the actual error
        return res.status(500).json({ message: error.message, status: false });
    }
}

async function RemoveFriend(req, res) {
    const con = await Connection();

    try {
        const { follower_id, following_id } = req.body;

        const sql = `
            DELETE FROM followers
            WHERE follower_id = ? AND following_id = ?
        `;

        const [result] = await con.execute(sql, [follower_id, following_id]);

        if (result.affectedRows > 0) {
            return res.json({ message: "Unfollowed Friend", status: true, output: { result } });
        } else {
            return res.json({ message: "No follow relationship found", status: false });
        }
    } catch (error) {
        console.error("Remove Friend Error:", error);
        return res.status(500).json({ message: error.message, status: false });
    }
}

async function GetFollowerList(req,res){
    
    const con = await Connection();

    try {
        const sql = `select * from followers`;

        const [result] = await con.execute(sql);

        if(result.length > 0){
            return res.json({message:"fetch followers list",status:true,output:{result}});
        }else{
            return res.json({message:"no followers list",status:true,output:[]});
        }

    } catch (error) {
        console.error("Follower_List error",error);
        return res.json({message:error.message,status:false});
    }
}


module.exports = {
    FollowFriend,GetFollowerList,RemoveFriend
}