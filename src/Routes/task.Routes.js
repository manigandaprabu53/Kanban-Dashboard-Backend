import express from "express";
import taskController from "../Controller/task.Controller.js";
import verifyAuth from "../Middleware/verifyAuth.js";

const router = express.Router();

router.get("/getalltask", verifyAuth, taskController.getAllTask);
router.post("/createtask", verifyAuth, taskController.createTask);
router.put("/updatetask/:id", verifyAuth, taskController.updateTask);
router.delete("/deletetask/:id", verifyAuth, taskController.deleteTask);

export default router;