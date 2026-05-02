const express = require("express");
const app = express();
const mongoose  = require("mongoose");
const jwt = require("jsonwebtoken");
const {authmiddleware} = require("./middleware")
const {User} = require("./models");
const z = require("zod");
const bcrypt = require("bcrypt");

app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/abhishek")
.then(()=>{
    console.log("mongoDB connected")
})
.catch((err)=>{
    console.log(err);
})





app.get("/signup",(req,res)=>{

})

app.get("/signin",(req,res)=>{
    
})

const signupSchema = z.object({
    username:z.string().min(8),
    password:z.string().min(6),
});

app.post("/signup",async(req,res)=>{

    const {data , success} = signupSchema.safeParse(req.body);
    if(!success){
        return res.status(403).json({
            message:"Incorrect inputs"
        })
    }
    const {username , password} = data ;
    const hashedPassword = await bcrypt.hash(password , 10);
    const userExist = await User.findOne({username:username})
    if(userExist){
       return res.status(401).json({
            message:"user is already here!"
        })
    }else{
        await User.create({
            username:username,
            password:hashedPassword
        })

        res.status(200).json({
            message:"signup done !"
        })
    }
    
})

app.post("/signin",async(req,res)=>{

    const {username , password} = req.body;
    const userExist = await User.findOne({username})
    if(!userExist){
        res.status(401).json({
            message:"invalid user or password or signup first"
        })
    }else{

        const passwordMatched = await bcrypt.compare(password ,userExist.password);

        if(passwordMatched){

             const token = jwt.sign({

            userId:userExist._id

        },"harkirat1234")

        res.json({
            token:token
        })

        }else{
            res.status(401).json({
                message:"invalid password"
            })
        } 
       
    }
    })
    


app.get("/",(req,res)=>{
    res.send("this is the home page ")
})


















app.listen(8080 , ()=>{
    console.log("server is running!");
})