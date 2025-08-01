import * as dotnev from 'dotenv'
dotnev.config()

interface IEnviroment{
    PORT: number
    HOST: string
}

const getConfing = () : IEnviroment => {
    return{
        HOST: process.env.HOST || 'localhost',
        PORT: process.env.PORT ? Number(process.env.PORT): 3000
    }
}

export const configEnv = getConfing()