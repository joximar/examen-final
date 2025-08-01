import express from 'express';
import { configEnv } from './config/environment.js';
import UserRouter from './routes/user.router.js';
import HabitsRouter from './routes/habits.router.js';
import HabitsRecordRouter from './routes/habitrecord.router.js';
import AuthenticationRouter from './routes/authentication.router.js';

const app = express();



// Middleware para parsear el cuerpo de las peticiones como JSON
app.use(express.json());

// Middleware para configurar el ruteo
app.use('/users',UserRouter)
app.use('/habits', HabitsRouter)
app.use('/habitrecord',HabitsRecordRouter)
app.use('/authentication', AuthenticationRouter)

app.listen(configEnv.PORT, configEnv.HOST, () => {
    console.log(`Servidor ejecutándose en http://${configEnv.HOST}:${configEnv.PORT}`);
});

