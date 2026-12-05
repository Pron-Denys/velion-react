import axios from 'axios';

export type UserMap = {
    "Nickname": string,
    "email": string,
    "phone": string,
    "avatar": string,
    "registeredAt": string
}

export async function axiosUserInfo(): Promise<UserMap> {
    const res = await axios.get("/UserDataForTest.json");
    return res.data;
}