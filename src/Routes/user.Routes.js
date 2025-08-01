import express from "express";
import userController from "../Controller/user.Controller.js";
import verifyAuth from "../Middleware/verifyAuth.js";
const router = express.Router();

router.post("/register", userController.register);
router.post("/login", userController.login);
router.post("/forgotpassword", userController.forgotPassword);
router.post("/resetpassword", userController.resetPassword);
router.get("/getuser", userController.getUserDetails);
router.put("/edituser", verifyAuth, userController.editUser)

export default router;