import { IHabitRecords } from "../models/habitrecord.model.js";
import { IHabits } from "../models/habits.model.js";
import { IUsers } from "../models/user.model.js";

export const users : IUsers[] = [
    {id: '1', name: 'Laura', email: 'laura@gmail.com', status: true },
    {id: '2', name: 'Carlos', email: 'carlos@gmail.com', status: false },
]

export const habits : IHabits[]=[
  { id: '1', name: 'Leer 10 min', description: 'Leer al menos 10 minutos por dia en las mañanas', status: true, user_id:'1'  },
  { id: '2', name: 'Tomar Agua', description: 'Tomar 8 vasos de agua al día.', status: false, user_id: '2' }    
]

export const habitsrecords : IHabitRecords[]=[
  { id: '1', habits_id: '1', date: new Date('2025-07-30') },
  { id: '2', habits_id: '2', date: new Date('2025-07-31') },
]



