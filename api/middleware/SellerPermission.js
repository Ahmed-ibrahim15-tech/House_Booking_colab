const User = require('../model/user.model')


module.exports =async function sellerPermission (req,res,next){
    try {
        const user = await User.findById(req.params)
        if(user.role !== 'seller'){
            return res.status(403).json({message:'forbidden'})
        }else{
            next()
        }
    } catch (error) {
        console.log(error)
    }
}