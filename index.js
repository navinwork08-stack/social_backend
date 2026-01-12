const express = require('express');
const app = express();
const port = 5000;
const mysql = require('mysql2/promise');
const cors = require('cors');
const http = require('http');

// import files
const Connection = require('./connection');
const RegisterRoute = require('./routes/register_route')
const LoginRoute = require('./routes/login_route')
const FollowRoute = require('./routes/follow_route')
const PostRoute = require('./routes/post_route')
const LikeRoute = require('./routes/like_route')
const ProfileRoute = require('./routes/profile_route');
const ChatRoute = require('./routes/chat_route')
const SearchUserRoute = require('./routes/user_profile_route')
const AIRoute = require('./routes/ai_route')
const StoryRoute = require('./routes/storyupload_route');

Connection();

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({extended:false}));

app.use("/uploads",express.static("uploads"));
app.use("/Registration",RegisterRoute);
app.use("/user",LoginRoute);
app.use("/follow",FollowRoute);

app.use("/postuploads",express.static("postuploads"));
app.use("/post",PostRoute);

app.use("/like",LikeRoute);
app.use("/profile",ProfileRoute);

app.use("/chatpic",express.static("chatpic"));
app.use("/chat",ChatRoute);

app.use("/search",SearchUserRoute);

app.use("/ai",AIRoute);

app.use("/storypost",express.static("storypost"));
app.use("/story",StoryRoute);

const myserver = http.createServer(app);

myserver.listen(port,()=>{
    console.log("server running");
})