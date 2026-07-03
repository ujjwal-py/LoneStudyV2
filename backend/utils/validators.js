import {z} from 'zod'

export const userValidate = z.object({
    name: z.string().trim().min(3).max(20),
    email:z.string().trim().toLowerCase().email(),
    password:z.string().min(8)
})

export const  taskValidate = z.object({
    user:z.string(1),
    title: z.string().trim().min(1).max(30),
    cycles: z.number().min(1),
    cycles_done: z.number().min(0),
    minutes:z.number().min(0)
})

