const express = require('express');
const bodyParser = require('body-parser');
const app = express();

const PORT = 3000;

// Dummy user database
const users = {
    testUser: 'securePassword',
};

app.use(bodyParser.json());

// Login endpoint
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (users[username] && users[username] === password) {
        console.log(`User ${username} logged in`);
        res.json({ success: true, message: 'Login successful' });
    } else {
        res.json({ success: false, message: 'Invalid username or password' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
