import e from "express";
import { signup } from "../controllers/auth.controller.js";
import validateToken from "../middlewares/auth.middleware.js";
import validateSchema from "../middlewares/validation.middleware.js";
import {userValidate} from "../../utils/validators.js";

const router = e.Router();

router.post('/signup', validateSchema(userValidate), signup);

export default router