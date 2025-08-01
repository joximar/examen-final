import { Request, Response } from "express";
import { HabitsRecordService } from "../services/habitrecord.service.js";

class HabitsRecordController{
    private service : HabitsRecordService
    constructor(){
        this.service = new HabitsRecordService()
    }

    //listado
    async getAll(req: Request, res: Response){
        try{
            const data = await this.service.getAll()
            res.status(200).json(data)
        }
        catch(error:any){
            res.status(500).json(error.message)
        }
    }

    //busqueda

    async getById(req: Request, res:Response){
        try{
            const id = req.params.id
            const habitrecord = await this.service.getById(id)
            res.status(200).json(habitrecord)
        }
        catch(error:any){
            if(error.message === 'Record de Habitos no Encontrado')
                res.status(404).json(error.message)
            else
                res.status(400).json(error.message)
        }
    }

    //crear
    async create(req:Request, res:Response){
        try{
            const newRecord = await this.service.create(req.body)
            res.status(201).json(newRecord)
        }
        catch(error:any){
            res.status(500).json({message: error.message})
        }
    }

    //actualizar

    async update(req: Request, res: Response){
        try{
            const id = req.params.id
            const Record = await this.service.update(id, req.body)
            res.status(200).json(Record)
        }
        catch(error:any){
            if(error.message === 'Record de Habito no Encontrado')
                res.status(404).json(error.message)
            else
                res.status(400).json(error.message)
        }
    }

    //eliminar

    async delete(req: Request, res: Response){
        const id = req.params.id
        await this.service.delete(id)
        res.status(204).json('Record de Habito Eliminado')
    }
}

export default new HabitsRecordController()