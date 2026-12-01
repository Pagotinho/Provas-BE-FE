import { api } from "../api";

export async function peoples(): Promise<any[]> {
    const response = await api.get<any[]>("/people");
    return response.data;
}