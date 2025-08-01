import mongoose from "./index.js";

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required"]
    },

    description: {
        type: String,
        required: [true, "Description is required"]
    },

    status: {
        type: String,
        enum: ["To Do", "In Progress", "Completed"],
        default: "To Do"
    },

    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Medium"
    },

    assignee: {
        type: String
    },

    dependinces: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "task"
    }]
},
{
    collection: "task",
    versionKey: false
})

export default mongoose.model("task", taskSchema)