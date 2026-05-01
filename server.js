const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Connecting to your established database
mongoose.connect('mongodb://localhost:27017/skinLoveAI')
    .then(() => console.log("✅ Database Linked: skinLoveAI"))
    .catch(err => console.error("❌ Connection Error:", err));

const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    skinType: { type: String, default: "Not Analyzed" }
});

const User = mongoose.model('User', userSchema);

app.post('/api/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, password: hashedPassword });
        await newUser.save();
        res.status(201).json({ message: "Success" });
    } catch (error) { res.status(400).json({ error: "Email exists" }); }
});

app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && await bcrypt.compare(password, user.password)) {
        res.json({ name: user.name, email: user.email });
    } else { res.status(401).json({ error: "Invalid credentials" }); }
});

app.listen(5000, () => console.log("🚀 Server: http://localhost:5000"));