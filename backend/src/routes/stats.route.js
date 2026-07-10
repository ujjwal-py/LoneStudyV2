import e from 'express'
import { getAllTasks, getTotalTask, getTotalMinutes } from "../controllers/stats.controller.js";
import protect from "../middlewares/auth.middleware.js";

const statsRouter = e.Router();
statsRouter.use(protect);
statsRouter.get('/tasks', getAllTasks);
statsRouter.get('/total-tasks', getTotalTask);
statsRouter.get('/total-minutes', getTotalMinutes);


export default statsRouter