const express = require('express');
const { LikeAdd,RemoveLike,GetUserLikes,GetLikeProfile } = require('../controllers/like')

const LikeRoute = express.Router();

LikeRoute.post('/likeadd',LikeAdd);
LikeRoute.delete('/deletelike',RemoveLike);
LikeRoute.get('/getlike',GetUserLikes);
LikeRoute.post('/getuserlike',GetLikeProfile);

module.exports = LikeRoute;