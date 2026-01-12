const express = require('express');
const { CountPost,CountFollower,GetFollowingList,SearchProfile } = require('../controllers/profile')
const ProfileRoute = express.Router();

ProfileRoute.post("/getpost",CountPost);
ProfileRoute.post("/getfollower",CountFollower);
ProfileRoute.post("/getfollowing",GetFollowingList);
ProfileRoute.post("/search/profile",SearchProfile);

module.exports = ProfileRoute;