const users = [];

exports.createUser = (req, res) => {
    const { name, email} = req.body;
    if (users.length>0){
        let matchedUser = users.find(item => item.name==name && item.email==email);
        console.log("data",matchedUser)
        if (matchedUser){
            res.status(400).json({message: "name or email already exists"});
        }
        else{
            const newItem = { id: users.length + 1, ...req.body };
            users.push(newItem);
            res.status(201).json({ message: "user added successfully", newItem });
        }
    }

    else{
        const newItem = { id: users.length + 1, ...req.body };
        users.push(newItem);
        res.status(201).json({ message: "user added successfully", newItem });
    }
    
}

exports.getAllUsers = (req, res) => {
    res.status(200).json({ users })
}

exports.getUserById = (req, res) => {
    const userId = req.params.id; // Access route parameters
    // Logic to fetch a specific user
    const user1 = users.find(user => user.id === parseInt(userId));

    res.status(200).json({ message: `Get user with ID: ${userId}`, user1 });
};

exports.updateUser = (req, res) => {
    const userId = parseInt(req.params.id);
    const updates = req.body;

    const user = users.find(i => i.id === userId);

    if (user) {
        for (const key in updates) {
            if (user.hasOwnProperty(key)) {
                user[key] = updates[key];
            }

        }
        res.json({ message: "details updated successfully", user });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
}

exports.deleteUser = (req, res) => {
    const userIndex = users.findIndex(i => i.id === parseInt(req.params.id));
    if (userIndex == -1) {
         res.status(404).send("user not found");
    }
    else {
       const deletedUser = users.splice(userIndex, 1);
        res.json(deletedUser);
    }

}


exports.users=users






