import bcrypt from "bcryptjs";
import "dotenv/config";
import jwt from "jsonwebtoken";
import { config } from "process";

const hashPassword = async (pass) => {

    let salt = await bcrypt.genSalt(Number(process.env.SALT));
    let hash = await bcrypt.hash(pass, salt);
    return hash;
}

const compareHash = async (str, hash) => {
    // console.log(str,hash)
    return bcrypt.compare(str, hash);
}

const createToken = async (payload) => {
    let token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRY
    })

    return token;
}

const decodeToken = async (token) => {
    return jwt.decode(token);
}

export default {
    hashPassword,
    compareHash,
    createToken,
    decodeToken
}