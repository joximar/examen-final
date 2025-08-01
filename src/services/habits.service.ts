import { habits, PrismaClient } from "../../generated/prisma/index.js";
import { IHabits } from "../models/habits.model.js";

export class HabitsService{
    private prisma : PrismaClient
    constructor(){
        this.prisma = new PrismaClient()
    }
    //listar
    async getAll(): Promise<IHabits[]>{
        return this.prisma.habits.findMany()
    }

    //busqueda
    async getById(id:string) : Promise<habits>{
        const habits = await this.prisma.habits.findUnique({
            where: {id}
        })

        if(!habits)
            throw new Error('Habito no encontrado')
        return habits
    }

    //insertar
    async create(habits:IHabits): Promise<IHabits>{
        if (!habits.name)
            throw new Error('El Titulo del Habito es Obligatorio')
        return await this.prisma.habits.create({
            data:habits
        })
    }

    //actualizar
    async update(id:string, habits: IHabits) : Promise<IHabits>{
        return await this.prisma.habits.update({
            where:{ id },
            data:{
                name : habits.name,
                description : habits.description,
                status : habits.status,
                user_id : habits.user_id
            }
        })        
    }

    //eliminar
    async delete(id:string) : Promise<void>{
        await this.prisma.habits.delete({
            where:{id}
        })
    }
}

