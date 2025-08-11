const allowedFileds = (allowed = [])=>{
    return (req,res,next)=>{
        const keys = Object.keys(req.body)
        const extra = keys.filter(key => !allowed.includes(key))
        if(extra.length > 0 ){
            res.status(400).json({message:`invalid fields: ${extra.join(', ')}`})
        }else{
            next()
        }
    }
}

const prohibitedFileds = (prohibited = [])=>{
    return (req,res,next)=>{
        const word = Object.keys(req.body).find(k=>prohibited.includes(k))
        if(word){
            res.status(400).json({message:`invalid fields ${word}`})
        }else{
            next()
        }
    }
}

module.exports = {allowedFileds, prohibitedFileds}