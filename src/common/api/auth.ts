import type {ApiResponseInterface, AuthenticationType} from "@/types";
import {apiCore} from "@/common/api/core";
import type {UserType} from "@/types";

const api = new apiCore();

async function login(params: Record<string, any>): Promise<AuthenticationType|undefined> {
    const baseUrl = '/auth/login';
    return await api.create<AuthenticationType>(baseUrl, params, true)
        .then((resp: ApiResponseInterface<AuthenticationType>) => {
            if (resp.status === 'success'){
                api.setLoggedInUser(resp.result);
                return {user: resp.result?.user, token: resp.result?.token} as AuthenticationType
            } else {
                return undefined
            }
        })
}

async function profile(): Promise<UserType|undefined> {
    const baseUrl = '/auth/profile';
    return await api.get<UserType>(baseUrl, {}, false)
        .then((resp: ApiResponseInterface<UserType>) => {
            return resp.result
        })
}

async function logout(): Promise<void> {
    const api = new apiCore();
    const baseUrl = '/auth/logout';
    return await api.create(baseUrl, {}, false).then((resp => {
        if (resp.status === 'success') {
            api.setLoggedInUser(undefined);
        }
    }))
}
export {login, profile, logout}
