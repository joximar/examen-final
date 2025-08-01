import { PrismaClient, users} from "../../generated/prisma/index.js";
import { IUsers } from "../models/user.model.js";

export class UserService{
    private prisma : PrismaClient
    constructor(){
        this.prisma = new PrismaClient()
    }

    //listar
    async getAll(): Promise<IUsers[]>{
        return this.prisma.users.findMany()
    }

    //busqueda
    async getById(id:string): Promise<users>{
        const users = await this.prisma.users.findUnique({
            where:{id}
        })

        if(!users)
            throw new Error('Usuario no encontrado')
        return users
    }

    //insertar
    async create(users:IUsers): Promise<IUsers>{
        if(!users.name)
            throw new Error('El Nombre es Obligatorio')

        //valido correo
        const emails = await this.prisma.users.findUnique({
            where: { email:users.email}
        })
        if (emails){
            throw new Error('Correo ya Existe Ingrese Otro')
        }
        
        return await this.prisma.users.create({
            data: users
        })
    }

    //actualizar
    async update(id:string, users: IUsers) : Promise<IUsers>{
        return await this.prisma.users.update({
            where: { id },
            data: {
                name : users.name,
                email : users.email,
                status : users.status
            }
        })
    }

    //eliminar
    async delete(id:string): Promise<void>{
        await this.prisma.users.delete({
            where: { id }
        })
    }
}