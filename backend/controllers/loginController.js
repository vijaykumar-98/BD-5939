const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registeredUsers = [];

exports.userRegister = async (req,res) => {
    const {email, password} = req.body;

    if (password.length<8){
        res.status(400).json({message: "password length must be equal to or more than 8"})
    }

    const hashedPassword = await bcrypt.hash(password,10);

    if (registeredUsers.length>0){
        let matchedUser = registeredUsers.find(i=> i.email===email);

        if (matchedUser){
            res.status(400).json({message: "Email already exists!"});
        }
        else{
            const newUser = {id:registeredUsers.length+1, email, hashedPassword};
            registeredUsers.push(newUser);

            // const payload = {email: email}

            // const token = jwt.sign(payload,"1234", {expiresIn: '30d'});


            res.status(200).json({message:"user registered successfully", newUser});
        }
    }
    else{
            const newUser = {id:registeredUsers.length+1, email, hashedPassword};
            registeredUsers.push(newUser);

            const payload = {email: email}

            // console.log("token",token);

            // localStorage.setItem({"jwtToken": token});

            res.status(200).json({message:"user registered successfully", newUser});
        }


}

exports.loginUser = async (req,res) => {
    const {email,password} = req.body;

    const user = await registeredUsers.find(i => i.email === email)

    console.log("user login", user);


    if (!user){
        res.status(400).json({message: "Invalid credentials"});

    }

    const isMatched = bcrypt.compare(password,user.hashedPassword);

    if (!isMatched){
        res.status(400).json({message: "Invalid credetials"});
    }

    const payload = {email}

    const token = jwt.sign(payload,"1234", {expiresIn: '30d'});


    res.status(200).json({message: "login successful", email,token});


}