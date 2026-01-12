const express = require('express');
const { CreateStory,GetStory,OtherStory,ViewStoryUser,CountView,UserCount } = require('../controllers/storyupload');
const multer = require('multer');
const path = require('path');
const StoryRoute = express.Router();

const storage = multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,path.join(__dirname,"../storypost"));
    },
    filename:function(req,file,cb){
        cb(null,`${Date.now()}-${file.originalname}`);
    }
});

const storypost = multer({storage:storage});

StoryRoute.post("/poststory",storypost.single("media_url"),CreateStory);
StoryRoute.get("/getstory",GetStory);
StoryRoute.get("/otherstory",OtherStory);
StoryRoute.post("/viewstory",ViewStoryUser);
StoryRoute.get("/viewcount",CountView);
StoryRoute.post("/findviewers",UserCount);

module.exports = StoryRoute;