import e from 'express';
import { addTask, updateTask, getAllTasks } from "../controllers/task.controller.js";
import protect from "../middlewares/auth.middleware.js";
import validateSchema from "../middlewares/validation.middleware.js";
import { taskValidate } from "../../utils/validators.js";

const router = e.Router();

router.use(protect);
router.get('/get-tasks', protect, getAllTasks);
router.post('/newtask', validateSchema(taskValidate), addTask);
router.put('/update/:id', protect, updateTask);

export default router;