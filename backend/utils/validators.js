import {z} from 'zod'

export const userSignUpValidate = z.object({
    name: z.string().trim().min(3).max(20),
    email:z.string().trim().toLowerCase().email(),
    password:z.string().min(8)
})

export const userSignInValidate = z.object({
    email: z.string().trim().email(),
    password: z.string().trim().min(8)
})

export const  taskValidate = z.object({
    title: z.string().trim().min(1).max(30),
    cycles: z.number().min(1),
    cycles_done: z.number().min(0),
    minutes:z.number().min(0)
})

