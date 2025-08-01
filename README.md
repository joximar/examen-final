## Descripción
Proyecto API REST de Tips de Programación

## Configuración

```bash
# Restaura las dependencias
npm install
```

## Compilación y ejecución

```bash
# Compilar en modo vigilante
npx tsc --watch

# Ejecución del servidor en modo vigilante
node --watch dist/app.js
```

## CONFIGURACION PRISMA

```bash
# isntalar prisma
npm install prisma --save-dev

# generar esquema
npx prisma init --datasource-provider mongodb --output ../generated/prisma

#instalar notenv
npm install dotenv

#instalar cliente prisma
npm install @prisma/client

#actualziar generate cada ves que se hagan cambios
npx prisma generate
```
