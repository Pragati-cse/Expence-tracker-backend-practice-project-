const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


//Signup
const signup = async(req,res) =>{
 try {
    const { name, email, password } = req.body ;


    if(!name || !email || !password){
        return res.status(400).json ({
            message: "All fields are required"
        })}

        //if alredy exists
    const existingUser  = await User.findOne({email});

    if(existingUser ) {
        return res.status(409).json ({
            message : "Email Aleredy exists"
        });
    }
   
    // for hash function 
    const hashedPassword = await bcrypt.hash(password, 10);

    //save in mongo db
    const newUser = new User({
    name,
    email,
    password: hashedPassword
});

await newUser.save();

res.status(201).json({
    message: "User registered successfully",
    user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email
    }
});

 }
   catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}


//login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

         // token jwt 
            const token = jwt.sign(
            { userId: user._id },
            "my_secret_key",
            { expiresIn: "1d" }
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

      res.status(200).json({
    message: "Login successful",
    token,
    user: {
        id: user._id,
        name: user.name,
        email: user.email
    }
});

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



module.exports = { signup , login};