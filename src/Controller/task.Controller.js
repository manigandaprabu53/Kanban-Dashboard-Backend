import taskModel from "../Model/taskModel.js";

const getAllTask = async (req, res) => {
    try {
        const task = await taskModel.find();

        res.status(200).send({message: "Task Fetched", data: task, success: true, error: false})
    } catch (error) {
        res.status(500).send({message: error.message || error, error: true, success: false})
    }
}


const createTask = async (req, res) =>{
    try {
        const {title, description} = req.body;

        if(!title){
            res.status(400).send({message: "Title Required", error: true, success: false});
        } else if(!description){
            res.status(400).send({message: "Description Required", error: true, success: false});
        }

        const task = await taskModel.create(req.body);
        await task.save();

        if(task){
            res.status(200).send({message: "Task Created", data: task, success: true, error: false})
        }

    } catch (error) {
        res.status(500).send({message: error.message || error, error: true, success: false})
    }
}


const updateTask = async (req, res) => {
    try {
        
        const task = await taskModel.findByIdAndUpdate(req.params.id, req.body, {new: true});

        res.status(200).send({message: "Task Updated", data: task, success: true, error: false})
    } catch (error) {
        res.status(500).send({message: error.message || error, error: true, success: false})
    }
}


const deleteTask = async (req, res) => {
    try {
        console.log(JSON.stringify(req.params.id))
        const task = await taskModel.findByIdAndDelete(req.params.id);

        res.status(200).send({message: "Task Deleted", success: true, error: false})
    } catch (error) {
        res.status(500).send({message: error.message || error, error: true, success: false})
    }
}

export default {
    getAllTask,
    createTask,
    updateTask,
    deleteTask
}