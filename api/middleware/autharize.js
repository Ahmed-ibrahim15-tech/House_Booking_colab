const jwt = require("jsonwebtoken")


//i used async before (role)and it broke the server i shouldn't have done this as i was resturning a non async function inside synce 
//which was copmletely uncessary 
const authazrize =  (role) => {
 return(req,res,next)=>{
    try {
    if(!req.auth || req.auth.role !==role){
        return res.status(403).json('forbidden')
    }
    next(); 
    }   
    catch (error) {
     console.log(error)   
    }
}
}
module.exports = authazrize