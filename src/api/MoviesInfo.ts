import axios from 'axios';
import type { MediaResponse } from "../types/MoviesType";


export async function axiosMoviesInfo(): Promise<MediaResponse> {
    const res = await axios.get("/JSON/Media.json");
    return res.data;
}