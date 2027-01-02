import axios from 'axios';
import { API_BASE_URL } from "./MoviesInfo";

export type UpdateUserRequest = {
  id: number;
  nickname: string;
  email: string;
  phone: string;
  avatar?: string | null;
}

export type UserProfile = {
  id: number;
  nickname: string;
  email: string;
  phone: string;
  avatar?: string | null;
  registeredAt: string;
}

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export async function axiosUpdateInfo(data: UpdateUserRequest): Promise<UserProfile> {
    const response = await apiClient.put<UserProfile>(`/user/${data.id}`, data);
    return response.data;
}