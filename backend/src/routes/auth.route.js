import e from "express";
import { signup, signin, getMe, logout } from "../controllers/auth.controller.js";
import validateToken from "../middlewares/auth.middleware.js";
import validateSchema from "../middlewares/validation.middleware.js";
import {userSignUpValidate, userSignInValidate} from "../../utils/validators.js";

const router = e.Router();

router.post('/signup', validateSchema(userSignUpValidate), signup);
router.post('/signin', validateSchema(userSignInValidate), signin);
router.get('/me', validateToken, getMe);
router.post('/logout', logout);

export default router