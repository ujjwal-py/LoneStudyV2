import e from 'express';
import { addTask } from "../controllers/task.controller.js";
import validateToken from "../middlewares/auth.middleware.js";
import validateSchema from "../middlewares/validation.middleware.js";
import { taskValidate } from "../../utils/validators.js";

const router = e.Router();

router.post('/newtask', validateSchema(taskValidate), addTask);

export default router;