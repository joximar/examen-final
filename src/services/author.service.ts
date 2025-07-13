import { authors } from "../database/db.js";
import { IAuthor } from "../models/author.model.js";

export class AuthorService {

    // Devuelve la lista de autores
    async getAll(): Promise<IAuthor[]> {
        return authors;
    }

    // Devuelve un autor segun su id
    async getById(id: string): Promise<IAuthor> {

        // Buscamos el autor por su id
        const author = authors.find(item => item.id === id);

        // Validamos si el autor NO existe
        if (!author)
            throw new Error(`Autor no encontrado`);

        return author;
    }

    // Inserta un nuevo usuario
    async create(author: IAuthor): Promise<IAuthor> {

        // Validamos si no hay un nombre
        if (!author.name)
            throw new Error('El nombre es obligatorio');

        // Agregamos el nuevo autor a la lista
        authors.push(author);

        // Respondemos con el nuevo autor creado
        return author;
    }

    // Actualiza a un usuario
    async update(id: string, author: IAuthor): Promise<IAuthor> {

        // Buscamos el indice del autor por su id
        const index = authors.findIndex(item => item.id === id);

        // Validamos si el autor existe
        if (index === -1)
            throw new Error('Author no encontrado');

        // Recuperamos los datos del autor
        const { name, isActive } = author; // (desestructuración)

        // Actualizamos los datos del autor    
        authors[index].name = name;
        authors[index].isActive = isActive;

        // Respondemos con el autor actulizado
        return authors[index];
    }

    // Elimina usuaio
    async delete(id: string): Promise<void> {

        // Buscamos el indice del autor por su id
        const index = authors.findIndex(item => item.id === id);

        // Validamos si el autor existe
        if (index === -1) {
            throw new Error('Author no encontrado');
        }

        // Eliminamos el autor
        authors.splice(index, 1);
    }

}