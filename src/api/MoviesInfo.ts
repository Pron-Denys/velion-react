import axios from 'axios';
import type { MediaResponse } from "../types/MoviesType";

export const API_BASE_URL = "https://localhost:7223/api";

export async function axiosMoviesInfo(): Promise<MediaResponse> {
    const res = await axios.get(`${API_BASE_URL}/mediacontent`);
    return res.data;
}