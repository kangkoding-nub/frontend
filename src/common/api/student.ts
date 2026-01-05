import {apiCore} from "@/common/api/core";
import type {ApiResponseInterface, StudentType} from "@/types";

const api = new apiCore()

async function get(params: Record<string, any> = {}, notification: boolean = false): Promise<StudentType[]> {
    const baseUrl = '/student'
    const result = await api.get<StudentType[]>(baseUrl, params, notification)
        .then((value: ApiResponseInterface<StudentType[]> ) => value.result);
    return result !== undefined ? result : [];
}

async function store(params: Record<string, any> = {}) {
    const baseUrl = '/student'
    const result =  await api.create<StudentType>(baseUrl, params, true)
        .then((resp) => resp.result)
    return result !== undefined ? result : [];
}

async function show(params: Record<string, any> = {}, notification: boolean = false): Promise<StudentType[]> {
    const baseUrl = `/student/${params.id}`
    const result = await api.get<StudentType[]>(baseUrl, params, notification)
        .then((value: ApiResponseInterface<StudentType[]> ) => value.result);
    return result !== undefined ? result : [];
}

async function update(params: Record<string, any> = {}) {
    const baseUrl = `/student/${params.id}`
    return await api.update<StudentType>(baseUrl, params, true).then((resp) => resp);
}

async function destroy(id: number|undefined) {
    const baseUrl = `/student/${id}`
    return await api.delete(baseUrl, true).then((resp) => resp);
}

export {get, store, show, update, destroy}
