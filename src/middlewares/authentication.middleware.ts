import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken"

//obtiene la clave sercreta del archivo .ev o usa un valor por defecto
const JWT_SECRET = process.env.JWT_SECRET || "secret"
//extender el objeto requies de edxpress para incluir la propiedar 'user'
//esto es util para que typescript no lance errores  al agregar datos personales

interface AuthRequest extends Request{
    user?: string | jwt.JwtPayload
}
// Define y exporta el middleware de autenticación
export const authenticationMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {

    // Extrae el encabezado de autorización (Authorization) de la solicitud
    const authHeader = req.headers.authorization;

    // Verifica que el encabezado exista y comience con "Bearer "
    if (!authHeader || !authHeader.startsWith('Bearer ')) {

        // Si no existe o no tiene el formato correcto, deniega el acceso
        res.status(401).json({ message: 'Acceso denegado. No se proporcionó token.' });
        return;
    }

    // Extrae el token eliminando el prefijo "Bearer "
    const token = authHeader.split(' ')[1];
    try {

        // Verifica y decodifica el token usando el secreto JWT
        const decoded = jwt.verify(token, JWT_SECRET);

        // Si es válido, almacena el payload decodificado en la propiedad `user` del request
        req.user = decoded;

        // Llama a la siguiente función del middleware
        next();

    } catch (error) {
        // Si el token no es válido o expiró, responde con un error 403
        res.status(403).json({ message: 'Token inválido o expirado.' });
    }
}