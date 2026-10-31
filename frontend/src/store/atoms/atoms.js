import {atom} from 'recoil'
import Api from '../../services/Api'




export const userAtom = atom({
    key: "user",
    default: null
})

export const authLoadingAtom = atom({
    key: "authLoadingAtom",
    default: true
})

export const timerAtom = atom({
    key: "timer",
    default: "25:00"
})

export const timerSessionAtom = atom({
    key: "timerSession",
    default: "WORK"
})
