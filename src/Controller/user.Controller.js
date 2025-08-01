import auth from "../Utils/auth.js";
import userModel from "../Model/userModel.js"
import crypto from "crypto";
import nodemailer from "nodemailer";

const register = async (req, res)=>{
    try {

        const {name, email, password} = req.body;

        if(!name){
            res.status(400).send({message: "Name is required", error: true, success: false})
        }else if(!email){
            res.status(400).send({message: "Email is required", error: true, success: false})
        }else if(!password){
            res.status(400).send({message: "Password is required", error: true, success: false})
        }
        
        let user = await userModel.findOne({email: email});
        
        if(user){
            res.status(400).send({message: "User Already Present", error: true, success: false});
        } else {
            req.body.password = await auth.hashPassword(password);
            await userModel.create(req.body)
            res.status(200).send({message: "Users Registered", error: false, success: true})
            console.log("After Creation")
        }
    } catch (error) {
        res.status(500).send({message: error.message || error, error: true, success: false})
    }
}

const login = async (req, res) => {
    try {
        
        const {email, password} = req.body;

        if(!email){
            res.status(400).send({message: "Email required", error: true, success: false});
        } else if(!password){
            res.status(400).send({message: "Password required", error: true, success: false});
        }

        const user = await userModel.findOne({email: email});

        if(!user){
            res.status(400).send({message: `${email} not registered`, error: true, success: false});
        }
        
        let checkPassword = await auth.compareHash(password, user.password);
        
        if(!checkPassword){
            res.status(400).send({message: "Incorrect Password", error: true, success: false});
        }

        const accessToken = await auth.createToken({name: user.name, email: user.email, id: user.id});

        res.status(200).send({message: "Login Successfull", token: accessToken, data: user, error: false, success: true});

    } catch (error) {
        res.status(500).send({message: error.message || error, error: true, success: false})
    }
}

const forgotPassword = async (req, res) => {
    try {
        const {email} = req.body;

        if(!email){ 
            res.status(400).send({message: "Email Required", error: true, success: false});
        }

        const user = await userModel.find({email: email});

        if(!user){
            res.status(400).send({message: `${email} not registered`, error: true, success: false});
        } else {
            user.token = crypto.randomBytes(10).toString("hex");
            user.tokenExpiry = Date.now()+600000;
            await user.save();
        }

        const transporter = nodemailer.createTransport({
            service: "Gmail",
            auth: {user: 'manigandaprabumani96271@gmail.com', pass: 'jkta zqzx gsyt dxzg'}
        })

        const mailOptions = {
            to: user.email,
            from: "passwordreset@gmail.com",
            subject: 'Password Reset',
            text: `You are receiving this because you (or someone else) have requested the reset of the password for your account.\n\n Please click on the following link, or paste this into your browser to complete the process:\n\n https://kanbandashboardapplication.netlify.app/login/resetpassword/${user.token}\n\n  If you did not request this, please ignore this email and your password will remain unchanged.\n`
        }

        transporter.sendMail(mailOptions, (err)=>{
            if(err){
                res.status(500).send({message: "Error Sending Mail", err})
            } else {
                res.status(200).send({message: "Password Reset Mail Sent", error: false, success: true})
            }
        })
        
    } catch (error) {
        res.status(500).send({message: error.message || error, error: true, success: false})     
    }
}


const resetPassword = async (req, res) => {
    try {
        
        const {id} = req.params.token;

        const user = await userModel.findOne({id: id, tokenExpiry: {$gt: Date.now()}})

        if(!user){
            res.status(400).send({message: "Password reset token is invalid or expired"})
        }

        user.password = await auth.hashPassword(req.body.password);
        user.token = null;
        user.tokenExpiry = null;
        await user.save();

        res.status(200).send({message: "Password Reset Successfull", error: false, success: true});

    } catch (error) {
        res.status(500).send({message: error.message || error, error: true, success: false})     
    }
}

const getUserDetails = async (req, res) => {
    try {
        
        const {id} = req.headers.id;

        if(!id){
            res.status(400).send({message: "UserId required", error: true, success: false});
        }

        const user = await userModel.findOne({id: id});

        if(!user){
            res.status(400).send({message: "User not found", error: true, success: false});
        }

        res.status(200).send({message: "User Data Fetched", data: user, success: true, error: false});
        
    } catch (error) {
        res.status(500).send({message: error.message || error, error: true, success: false})     
    }
}

const editUser = async (req, res) => {
    try {
        const id = req.headers.id;
        const {name, email} = req.body;

        const updateUser = await userModel.updateOne({id: id}, {
            ...(name && {name: name}),
            ...(email && {email: email})
        })

        res.status(200).send({message: "Data Updated", error: false, success: true});

    } catch (error) {
        res.status(500).send({message: error.message || error, error: true, success: false})     
    }
}
export default {
    register,
    login,
    forgotPassword,
    resetPassword,
    getUserDetails,
    editUser
}