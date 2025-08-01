import { ObjectId } from "mongodb";
import { habitrecords, PrismaClient } from "../../generated/prisma/index.js";
import { IHabitRecords } from "../models/habitrecord.model.js";

export class HabitsRecordService{
    private prisma : PrismaClient
    constructor(){
        this.prisma = new PrismaClient()
    }

    //listar 
    async getAll(): Promise<IHabitRecords[]>{
        return this.prisma.habitrecords.findMany()
    }

    //busqueda
    async getById(id:string) : Promise<habitrecords>{
        const habitrecord = await this.prisma.habitrecords.findUnique({
            where: {id}
        })
        if(!habitrecord)
            throw new Error('Record de Habitos no encontrado')
        return habitrecord
    }

    //insertar
    async create(habitrecord:IHabitRecords): Promise<IHabitRecords>{
        //if(!habitrecord.date)
          // throw new Error('La Fecha del Cumnplimiento es Obligatorio')
       // return await this.prisma.habitrecords.create({
          //  data : habitrecord
       // })

         if (!ObjectId.isValid(habitrecord.habits_id)) {
             throw new Error("habits_id inválido");
            }

        const habitExists = await this.prisma.habits.findUnique({
        where: { id: habitrecord.habits_id }
        });
        if (!habitExists) {
            throw new Error("El hábito no existe");
         }

        // No validar date, se pone automáticamente si no se envía
        return await this.prisma.habitrecords.create({
            data: habitrecord
        });
    }

    //actualizar
    async update(id:string, habitrecord:IHabitRecords) : Promise<IHabitRecords>{
        const data: any = { ...habitrecord };
        delete data.id; // evitar modificar id

        return await this.prisma.habitrecords.update({
            where: { id },
            data
  });
    }

    //eliminar
    async delete(id:string): Promise<void>{
        await this.prisma.habitrecords.delete({
            where:{ id }
        })
    }
}