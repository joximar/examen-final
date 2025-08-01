import { Router } from "express";
import authenticationController from "../controllers/authentication.controller.js";

const AuthenticationRouter = Router()

AuthenticationRouter.post('/register',(req, res)=>authenticationController.register(req,res))
AuthenticationRouter.post('/login',(req, res)=>authenticationController.login(req,res))

export default AuthenticationRouter