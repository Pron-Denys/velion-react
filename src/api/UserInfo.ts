import axios from 'axios';
import { API_BASE_URL } from "./MoviesInfo";

export type UserMap = {
    id: number,
    nickname: string,
    email: string,
    phone: string,
    avatar: string,
    registeredAt: string
}

const MOCK_USER_ID = 1;

export async function axiosUserInfo(): Promise<UserMap> {
    const res = await axios.get(`${API_BASE_URL}/user/${MOCK_USER_ID}`);
    return res.data;
}