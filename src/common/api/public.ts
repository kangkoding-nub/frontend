import {apiCore} from "@/common/api/core";
import type {YearType} from "@/types";
import type {StudentType} from "@/types/model/student";

const api = new apiCore()

async function year(params: Record<string, any> = {}, notification: boolean = false): Promise<YearType[]|undefined> {
    const baseUrl = 'public/year'
    return await api.get<YearType[]>(baseUrl, params, notification)
        .then((resp) => {
            return resp.result
        });
}

async function register(params: Record<string, any> = {}) {
    const baseUrl = '/public/register'
    const result =  await api.create<StudentType>(baseUrl, params, true)
        .then((resp) => resp.result)
    return result !== undefined ? result : false;
}

async function student(params: Record<string, any> = {}, notification: boolean = false): Promise<Partial<StudentType>[]|undefined> {
    const baseUrl = 'public/student'
    return await api.get<Partial<StudentType>[]>(baseUrl, params, notification)
        .then((resp) => {
            return resp.result
        });
}

export {year, register, student}