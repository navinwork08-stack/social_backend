const express = require('express');
const { Register,GetRegisterUser,UpdateUser } = require('../controllers/register');
const multer = require('multer');
const path = require('path');

const RegisterRoute = express.Router();

const Storage = multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,path.join(__dirname, "../uploads"));
    },
    filename:function(req,file,cb){
        cb(null,`${Date.now()}-${file.originalname}`);
    }
});

const uploads = multer({storage:Storage});

RegisterRoute.post("/profile", uploads.single("profilepic") ,Register);
RegisterRoute.get("/discoveruser",GetRegisterUser);

RegisterRoute.put("/update",uploads.single("profile_img"),UpdateUser);

module.exports = RegisterRoute;