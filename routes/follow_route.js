const express = require('express');
const { FollowFriend,GetFollowerList,RemoveFriend } = require('../controllers/follow');

const FollowRoute = express.Router();

FollowRoute.post("/friendfollow",FollowFriend);
FollowRoute.get("/getfolloers/list",GetFollowerList);
FollowRoute.delete("/unfollowfriend",RemoveFriend);

module.exports = FollowRoute;