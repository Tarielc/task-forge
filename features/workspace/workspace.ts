import { UserId } from "../authentication/user";

export type Workspace = {
    id: string,
    name: string,
    description: string,
    owner: UserId, //userId
    members: UserId[], //userId[]
}