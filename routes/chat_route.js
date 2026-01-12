const express = require('express');
const { GetUser,SendMsg,ShowMsg,MessageUser } = require('../controllers/chat')
const multer = require('multer');
const path = require('path');
const ChatRoute = express.Router();

ChatRoute.get('/getuser',GetUser);

const storage = multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,path.join(__dirname,"../chatpic"));
    },
    filename: function(req, file, cb){
        const timestamp = Date.now(); // safe timestamp
        const originalName = file.originalname.replace(/\s+/g, "_"); // replace spaces
        cb(null, `${timestamp}-${originalName}`);
    }
})

const chatpic = multer({storage:storage});
ChatRoute.post("/send",chatpic.single("msgimg"),SendMsg);
ChatRoute.post("/display",ShowMsg);
ChatRoute.post("/users/message",MessageUser);

module.exports = ChatRoute;