import { AuthenticationService } from "../services/authentication.service.js";
import { Request, Response } from "express";

class AuthenticationController{
    private service : AuthenticationService
    constructor(){
        this.service = new AuthenticationService()
    }

    // Método para registrar un nuevo usuario
    async register(req: Request, res: Response) {
        // Extrae email y password del cuerpo de la solicitud
        const { name, email, status} = req.body;
        try {
            // Llama al servicio para registrar al usuario
            await this.service.register(name, email, status);
            // Si todo va bien, responde con código 201 y un mensaje
            res.status(201).json({ msg: 'Usuario creado' });
        } catch (error: any) {
            // Si ocurre un error, responde con código 400 y el mensaje del error
            res.status(400).json({ msg: error.message })
        }
    }
    // Método para autenticar (login) al usuario
    async login(req: Request, res: Response) {
        // Extrae email y password del cuerpo de la solicitud
        const { email } = req.body;
        try {
            // Llama al servicio para obtener el token
            const token = await this.service.login(email);
            // Devuelve el token como respuesta
            res.json({ token });
        } catch (err: any) {
            // Si las credenciales son inválidas u ocurre un error, responde con código 400
            res.status(400).json({ msg: err.message });
        }
    }
}

export default new AuthenticationController()