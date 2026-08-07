import {z} from 'zod'

export const userSignUpValidate = z.object({
    name: z.string().trim().min(3).max(20),
    email:z.string().trim().toLowerCase().email("should be a valid email"),
    password:z.string().min(8),
    timezone: z.string().trim().min(1).max(100).optional().default('UTC'),
})

export const userSignInValidate = z.object({
    email: z.string().trim().email(),
    password: z.string().trim().min(8, "Password must be atleast 8 chars"),
    timezone: z.string().trim().min(1).max(100).optional().default('UTC'),
})

export const  taskValidate = z.object({
    title: z.string().trim().min(1).max(30),
    completed: z.boolean(),
    cycles: z.number().min(1, "Cycles can't be less than 0"),
    cycles_done: z.number().min(0),
    minutes:z.number().min(0)
})

