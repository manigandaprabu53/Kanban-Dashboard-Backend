import generateUUID from "../Utils/helper.js";
import mongoose from "./index.js";
import validator from "../Utils/validators.js";

const userSchema = new mongoose.Schema(
    {
        id: {
            type: String,
            default: function (){
                return generateUUID()
            }
        },

        name: {
            type: String,
            required: [true, "Name is required"]
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            validate: {
                validator: validator.validateEmail,
                message: props=>`${props.value} not valid email`
            }
        },

        password: {
            type: String,
            required: [true, "Password is required"],
            validate: {
                validator: validator.validatePassword,
                message: props=>`${props.value} doesn't meet requirement`
            }
        },

        token: {
            type: String,
            default: null
        },

        tokenExpiry: {
            type: Date,
            default: null
        },

        role: {
            type: String,
            enum: ["Admin", "User"],
            default: "User"
        }
    },

    {
        collection: "users",
        versionKey: false
    }
)

export default mongoose.model("users", userSchema);