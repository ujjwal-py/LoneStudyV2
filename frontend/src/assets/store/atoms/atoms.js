import {atom} from 'recoil'


export const user = atom({
    key: "user",
    default: null
})

export const timerAtom = atom({
    key: "timer",
    default: "25:00"
})

