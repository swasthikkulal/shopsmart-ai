const User = require("../models/User");
const bcrypt = require("bcrypt");
require('dotenv').config();

const jwt = require("jsonwebtoken")

const userRegister = async (req, res) => {
    try {
        console.log(req.body);
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.json({ success: false, message: "All fields are required" })
        }
        const checkUser = await User.findOne({ email: email })
        if (checkUser) {
            return res.json({ success: false, message: "This user already registered" })
        }
        const securePassword = await bcrypt.hash(password, 10)
        const registerUser = await User.create({
            name,
            email,
            password: securePassword,
            createdAt: new Date().toISOString
        })
        const saveUser = await registerUser.save()
        return res.status(201).json({ success: true, data: saveUser, message: "User registerd successfully" })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

const userLogin = async (req, res) => {
    try {
        console.log(req.body);
        const { email, password } = req.body;
        if (!email || !password) {
            return res.json({ success: false, message: "All fields are required" })
        }
        const findUser = await User.findOne({email});
        if (!findUser) {
            return res.json({ success: false, message: "Invalid credentials" })
        }
        const comparePassword = await bcrypt.compare(password, findUser.password);
        if (!comparePassword) {
            return res.json({ success: false, message: "Invalid credentials" });
        }
        const token = jwt.sign({ id: findUser._id, email: findUser.email }, process.env.SECRET_KEY)
        console.log(token);
        return res.status(201).json({ success: true, token, message: "Login successfull" })

    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

module.exports = { userLogin, userRegister }