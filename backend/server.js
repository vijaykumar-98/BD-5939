const express = require('express');
const userRoutes = require('./routes/userRoutes');
const { users } = require('./controllers/userController');
const loginRoutes = require("./routes/loginRoutes");
const cors = require('cors');

const app = express();

// Use built-in middleware for parsing JSON bodies
app.use(express.json());
app.use(cors());

// Mount the user routes
app.use('/api/users', userRoutes);

app.use("/api/signup", loginRoutes);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
