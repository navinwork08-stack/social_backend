const express = require('express');
const { AddPost,GetPost,ProfilePostUser,Abc } = require('../controllers/post');
const multer = require('multer');
const path = require('path');
const PostRoute = express.Router();

const storage = multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,path.join(__dirname, "../postuploads"));
    },
    filename:function(req,file,cb){
        cb(null,`${Date.now()}-${file.originalname}`);
    }
})

const postuploads = multer({storage:storage});

PostRoute.post("/createpost",postuploads.single("postimg"),AddPost);
PostRoute.get("/getpost",GetPost);
PostRoute.post("/userpost",ProfilePostUser);
PostRoute.post("/follow/list",Abc);

module.exports = PostRoute;