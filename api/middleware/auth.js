const jwt = require('jsonwebtoken')


const tokenVeryfiy = (req,res,next)=>{

    //i store the jwt token inside cookie since in login and register after thier done they genrate a token but then i store it in a cookie
    //but instead of reguler cookie i used cookie parser with httpOnly so none can steal the cookie 
    // const authtoken = req.cookies.authcookie
    // const token = authtoken?.startsWith('Bearer')? authtoken.split(' ')[1] : null;
    const token =  req.cookies.authcookie
    if(!token ){
        return res.status(401).json({message:'no token given to the header'})
    }
    try {
        const decode = jwt.verify(token,process.env.JWT_SECRET)
        req.auth = decode
        next()
    } catch (error) {
       console.log(error) 
    }
}

module.exports = tokenVeryfiy