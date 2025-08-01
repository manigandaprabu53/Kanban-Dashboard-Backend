import express from "express";
import userRoutes from "./user.Routes.js";
import taskRoutes from "./task.Routes.js";


const router = express.Router();

router.use("/user", userRoutes);
router.use("/task", taskRoutes);


export default router