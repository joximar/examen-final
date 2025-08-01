import { PrismaClient, users } from "../../generated/prisma/index.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET!;

export class AuthenticationService{
    
    private prisma : PrismaClient
    constructor(prisma: PrismaClient = new PrismaClient()){
        this.prisma = prisma
    }

        // Método para registrar un nuevo usuario
    async register( name: string, email: string, status: boolean): Promise<void> {
        // Verifica si ya existe un usuario con ese email
        const existing = await this.prisma.users.findUnique({ where: { email } });
        // Si el usuario ya existe, lanza un error
        if (existing) {
            throw new Error("Usuario ya registrado");
        }
        // Hashea la contraseña con un salt de 10 rondas
        //const hashed = await bcrypt.hash(email, 10);
        // Crea el nuevo usuario con email y contraseña hasheada
        await this.prisma.users.create({
            data: {
                name,
                email,
                status
            },
        });
    }
    // Método para iniciar sesión y devolver un token JWT
    async login(email: string): Promise<string> {
        // Busca el usuario por email
        const user = await this.prisma.users.findUnique({ where: { email } });
        // Si no existe, lanza error de credenciales inválidas
        if (!user) {
            throw new Error("Credenciales inválidas");
        }
        // Compara la correo ingresada con la guardada en la base de datos
        ///const valid = await bcrypt.compare(email, user.email);
        // Si no coincide, lanza error de credenciales inválidas
        //if (!valid) {
           // throw new Error("Credenciales inválidas");
        //}
        // Si las credenciales son válidas, genera y retorna un token JWT
        const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "3m" });
        return token;
    }

        // Método para obtener un usuario por su ID
    async getUserById(userId: string): Promise<users | null> {
        // Retorna el usuario encontrado por ID o null si no existe
        return this.prisma.users.findUnique({ where: { id: userId } });
    }
}