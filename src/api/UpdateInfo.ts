export type UserMap = {
    "Nickname": string,
    "email": string,
    "phone": string,
    "avatar": string,
    "registeredAt": string
}

export async function axiosUpdateInfo(data: UserMap): Promise<UserMap> {
    return data;
}