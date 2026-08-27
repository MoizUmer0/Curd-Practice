const User = require("../model/User")

async function handleCreateUser(req,res){
    const {Name,email,age,password} = req.body
        if(!Name||!email||!password||!age
      ){
        return res.status(400).json({msg:`All fields are required`})
      }
    const result = await User.create({
        Name,
        email,
        age,
        password
    })
        console.log(result)
      return res.status(200).json({msg:"Success",id:result._id})
}

async function handelGetAllUsers(req,res){
            const result = await User.find({})
        return res.status(200).json(result)
}

async function handleDeleteUser(req,res) {
    await User.findByIdAndDelete(req.params.id)
        return res.status(200).json({
        message: "User deleted successfully"
    });
}

async function handleUpdateUser(req,res) {
     const { Name, email, age } = req.body;
    await User.findByIdAndUpdate(req.params.id,
        {
            Name,
            email,
            age,
        },
        { returnDocument: "after" }
    )
    
            return res.status(200).json({
        message: "User updated successfully"
    });
}

module.exports={
    handleCreateUser,
    handleDeleteUser,
    handleUpdateUser,
    handelGetAllUsers
}