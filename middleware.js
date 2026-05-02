const jwt = require("jsonwebtoken");

function authMiddleware(req,res,next){

    const {token} = req.headers ; 
    const decode = jwt.verify(token , "harkirat1234");
    const userId = decode.userId;

    if(userId){

        req.userId = userId
        next()

    }else{
        res.status(401).json({
            message:"inavalid token or something wrong !"
        })
    }

}

module.exports = {authMiddleware};