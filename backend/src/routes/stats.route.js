import e from 'express'
import { getAllTasks } from "../controllers/stats.controller.js";
import protect from "../middlewares/auth.middleware.js";

const statsRouter = e.Router();
statsRouter.use(protect);
statsRouter.get('/tasks', getAllTasks);

export default statsRouter