import { Request, Response } from "express";
import { UserService } from "../services/user.service.js";
import { ObjectId } from "mongodb";

class UserController{
    private service : UserService
    constructor(){
        this.service = new UserService()
    }

    //listado
    async getAll(req: Request, res: Response){
        try {
            const data = await this.service.getAll()
            res.status(200).json(data)
        }
        catch (error:any){
            res.status(500).json(error.message)
        }
    }

    //busqueda
    async getById(req:Request, res: Response){
        try{
            const id = req.params.id
            const users = await this.service.getById(id)
            res.status(200).json(users)
        }
        catch(error : any){
            if(error.message === 'Usuario no Encontrado')
                res.status(404).json(error.message)
            else
                res.status(400).json(error.message)
        }
    }

    //crear
    async create(req:Request, res:Response){
        try{
            const newUsers= await this.service.create(req.body)
            res.status(201).json(newUsers)
        }
        catch(error:any){
            res.status(500).json({message: error.message})
        }
    }

    //actualizar

    async update(req:Request, res:Response){
        try{
            const id = req.params.id
            const users = await this.service.update(id, req.body)
            res.status(200).json(users)
        }
        catch(error:any){
            if(error.message === 'Usuario no Encontrado')
                res.status(404).json(error.message)
            else
                res.status(400).json(error.message)
        }
    }

    //eliminar
    async delete(req: Request, res: Response){
        const id = req.params.id
        await this.service.delete(id)
        res.status(204).json('Usuario Eliminado')
    }
}

export default new UserController()