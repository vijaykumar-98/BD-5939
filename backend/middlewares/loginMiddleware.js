exports.loginMiddleware = (req,res,next) => {
    const {email, password} = req.body;

    if (password.length <8){
        return res.status(400).json({
         message: "password must be minimum 8 length"
        })

    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(email)){
        return res.status(400).json({message: "Invalid email format"});
    }

    next();









}