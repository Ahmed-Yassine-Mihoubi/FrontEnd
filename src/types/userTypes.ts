export interface Usertype{
    _id? : string,
    name: string,
    email: string,
    password: string,
    isAdmin?: boolean,
    createdAt?: Date,
    birthDate?: Date
}
