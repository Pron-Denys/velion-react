import { useEffect, useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { axiosUserInfo } from '../../api/UserInfo';
import type { UserMap } from '../../api/UserInfo';
import { axiosUpdateInfo } from '../../api/UpdateInfo';
import { ImgAvatar } from './ImgAvatar';
import { AreaUserData } from './AreaUserData';
import { queryClient } from "../../main";
import { AvatarChangeList } from './AvatarChangeList';

import "./AccountPage.css"

const emailRegex: RegExp = /^(?:\+?38)?0\d{9}$/;

const internationalPhoneRegex = /^\+?[1-9]\d{9,14}$/;

function isValidPhone(input: string): boolean {
    const cleaned = input.replace(/[\s\-()]/g, "");
    return internationalPhoneRegex.test(cleaned);
}

export const AccountInfo = () => {
    const { data, isLoading, isError, error, isFetching } = useQuery({
        queryKey: ['userInfo'],
        queryFn: axiosUserInfo,
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: true
    });

    const updateUserMutation = useMutation({
        mutationFn: axiosUpdateInfo,
        onSuccess: (updatedData) => { queryClient.setQueryData(['userInfo'], updatedData) },
        onError: (e) => { console.log(e) }
    }
    );

    const [isAvatarEdit, setAvatarEdit] = useState(false);

    useEffect(() => {
        if (data) console.log('User info loaded:', Object.keys(data).length);
    }, [data]);

    if (isLoading) return <p className="status">Завантаження даних...</p>;
    if (isError) return <p className="error">Помилка: {(error as Error).message}</p>;

    const handleNicknameChange = async (text: string) => {
        if (!data) return;
        if (data.Nickname === text) return;
        const newData: UserMap = { ...data, Nickname: text };
        await updateUserMutation.mutateAsync(newData);
    }

    const handleEmailChange = async (text: string) => {
        if (!data) return;
        if (data.email === text) return;

        const newData: UserMap = { ...data, email: text };
        await updateUserMutation.mutateAsync(newData);
    }

    const handlephoneChange = async (text: string) => {
        if (!data) return;
        if (data.phone === text) return;

        const newData: UserMap = { ...data, phone: text };
        await updateUserMutation.mutateAsync(newData);
    }

    const updateAvatar = async (id: string) => {
        if (!data) return;
        if(data?.avatar === id) return;

        const newData: UserMap = { ...data, avatar: id };
        await updateUserMutation.mutateAsync(newData);
    }

    return (
        <div className='account-page'>
            {isFetching && <p className="fetching">Оновлення...</p>}
            <div className='account-content'>
                <div className='account-avatar'>
                    <ImgAvatar path={data?.avatar} onEdit={setAvatarEdit} />
                    <p className='account-registered'>Member since {data?.registeredAt}</p>
                </div>
                {!isAvatarEdit ? 
                <div className='account-fields'>
                    <AreaUserData
                        value={data?.Nickname ?? "Nickname"}
                        type='text'
                        label="NickName"
                        textError="Мінімум 4 символи"
                        onEdit={handleNicknameChange}
                        isValid={(text: string) => text.trim().length >= 3 ? true : false}
                    />

                    <AreaUserData
                        value={data?.email ?? "email"}
                        type='email'
                        label="Email"
                        textError="Некоректний формат email"
                        onEdit={handleEmailChange}
                        isValid={(text: string) => emailRegex.test(text)}
                    />

                    <AreaUserData
                        value={data?.phone ?? "phone"}
                        type='text'
                        label="Phone"
                        textError="Некоректний формат номеру"
                        onEdit={handlephoneChange}
                        isValid={isValidPhone}
                    />
                </div> 
                :
                <AvatarChangeList id={data?.avatar} setId={updateAvatar}/>
                }
            </div>
        </div>
    );
}

