const express = require('express');
const { ParticularUserPost,PostCountLike,GetFollower_User,GetFollowing_User } = require('../controllers/user_profile')
const SearchUserRoute = express.Router();

SearchUserRoute.post("/searchpost",ParticularUserPost)
SearchUserRoute.post("/searchcount",PostCountLike)
SearchUserRoute.get("/followerget",GetFollower_User);
SearchUserRoute.get("/followingget",GetFollowing_User);

module.exports = SearchUserRoute