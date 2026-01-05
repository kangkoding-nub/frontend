import type {UserType} from "@/types";

export type AuthenticationType  = {
    user?: UserType;
    token: string;
}

export type LoginFormType = {
    email: string;
    password: string;
}