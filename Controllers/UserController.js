const User = require('../Models/UserModel');
const nodemailer = require('nodemailer');
const registerUser = async (req, res) => {
    try {
        const { name, email, phone, address } = req.body;

        if (!name || !email || !phone || !address) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        // Verify email connection
        await transporter.verify();

        // Admin email
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.ADMIN_EMAIL,
            subject: "New User Registered",
            text: `
                New User Registered Successfully!

                Name: ${name}
                Email: ${email}
                Phone: ${phone}
                Address: ${address}
            `
        });

        // User confirmation email
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Registration Successful",
            text: "You have registered successfully!"
        });

        return res.status(200).json({
            message: "User Registered Successfully!"
        });

    } catch (error) {
        console.error("Registration Error:", error);

        return res.status(500).json({
            message: "Email Sending Failed",
            error: error.message
        });
    }
};

const NewUser = async (req, res) => {
    try {
        const { name, email, phone, address } = req.body;

        const user = new User({
            name,
            email,
            phone,
            address
        });

        await user.save();

        res.status(201).json({
            message: "User Registered Successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Dashboard - Get All Users
const getUsers = async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json({
            totalUsers: users.length,
            users
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
module.exports = { NewUser, getUsers, registerUser };