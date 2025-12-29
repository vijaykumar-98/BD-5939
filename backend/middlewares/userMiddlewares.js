exports.postValidator = (req, res, next) => {
  const {name,email, contact}= req.body;  


  if (!name){
    return res.status(400).json({ message: 'name field is required.' });
  }

  if (!email) {
    return res.status(400).json({ message: 'Email field is required.' });
  }

  if (!contact){
    return res.status(400).json({message: "contact field is required"});
  }

  const phonePattern = /^(\+\d{1,3}[- ]?)?\d{10}$/; 
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;



  if (name.length < 3 ) {
    return res.status(400).json({message: "name length must be more than 3"});
  }

  if (!emailRegex.test(email)){
    return res.status(400).json({message: "invalid email format!"})
  }

  if (!phonePattern.test(contact)){
    return res.status(400).json({message: "invalid contact number format!"})
  }

  next();
}


