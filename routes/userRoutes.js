// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Example route
// router.get("/", (req, res) => {
//   res.send("User route is working!");
// });

router.post('/register', async (req,res) => {
    try {
        const{name , email, password,age } = req.body;
        const newUser = await User.create({name,email,password,age});
        res.json(newUser);
    }catch (error) {
        res.status(500).json({error: "Error creating user"});
    }
});

router.get("/users",async (req,res)=>{
    try{
        const users = await User.find();
    res.json(users);
    }catch(error){
        res.status(500).json({error: "Error!"});
    }
});

router.delete("/users/:id",async (req,res)=>{
    try{
        await User.findByIdAndDelete(req.params.id);
        res.json({ message:"User deleted successfully!"});
    }catch(error){
        res.status(500).json({error:"Error deleting user!"});
    }
});
router.put("/users/:id", async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;

  try {
    const user = await User.findByIdAndUpdate(id, updatedData, {
      new: true,
      runValidators: true
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Error updating user",error });
  }
});





module.exports=router;
