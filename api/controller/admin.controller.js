const {User, userValidationSchema} = require('../model/user.model')
const House = require('../model/house.model')
const BAR = require('../model/renting_buying.model')
const bcrypt = require('bcrypt')


const GetAllUsers = async(req,res)=>{
    const users= await User.find()
    res.status(200).json(users)
    if(!users){
        res.json({message:'no users found'})
    }
}

const GetUser=async(req,res)=>{
    const user = await User.findById(req.params.id)
    res.status(200).json(user)
    if(!user){
        res.status(404).json({message:'user not found'})
    }
}


//make update user yourself

//i have done it but i was bad and i couldn't figure out what to do so i had to ask ai to refactor it
const UpdateUser = async (req, res) => {
    try {
        // If a new password is provided and it's not an empty string, hash it.
        if (req.body.password && req.body.password.trim() !== '') {
            const salt = await bcrypt.genSalt(10);
            req.body.password = await bcrypt.hash(req.body.password, salt);
        } else {
            // If password is not provided or is empty, remove it from the object
            // so we don't overwrite the existing password with an empty value.
            delete req.body.password;
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true } // `new: true` returns the updated document
        );

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ message: 'User updated successfully', user: updatedUser });

    } catch (error) {
        res.status(500).json({ message: 'Error updating user', error: error.message });
    }
};




const DeleteUser=async(req,res)=>{
    const deletedUser = await User.findByIdAndDelete(req.params.id)
    if(!deletedUser){
        res.status(404).json({message:'user not found'})
    }
    res.status(200).json(deletedUser,{message:'user deleted'})
}

const PrivilageAccess = async(req,res)=>{
    const user = await User.findById(req.params.id)
    if(!user){
        res.status(404).json({message:'user not found'})
    }

    //rebuild this part
    const roles  = ['user','seller','admin']
    if(roles.includes(req.body.role)){
        switch (req.body.role){
            case "seller":
                user.role = 'seller'
                await user.save()
                res.status(200).json(user.role)
                break;
            case "admin":
                user.role = "admin"
                await user.save()
                res.status(200).json(user.role)
                break;
            case "user":
                user.role = "user"
                await user.save()
                res.status(200).json(user.role)
                break;
            default:
                res.status(401).json({message:"This role doesn't exist"})
        }   

    }
    res.status(200).json(user.role)

}


//consdier adding global discount

module.exports = {
    GetAllUsers,
    GetUser,
    UpdateUser,
    DeleteUser,
    PrivilageAccess,
}
