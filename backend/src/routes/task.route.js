import e from 'express';
import { addTask, updateTask, getAllTasks } from "../controllers/task.controller.js";
import protect from "../middlewares/auth.middleware.js";
import validateSchema from "../middlewares/validation.middleware.js";
import { taskValidate } from "../../utils/validators.js";

const router = e.Router();

router.use(protect);
router.get('/task', protect, getAllTasks);
router.post('/task', validateSchema(taskValidate), addTask);
router.put('/task/:id', protect, updateTask);

export default router;