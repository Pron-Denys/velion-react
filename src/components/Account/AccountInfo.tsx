import { useEffect, useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { axiosUserInfo } from '../../api/UserInfo';
import type { UserProfile } from '../../api/UpdateInfo';
import { axiosUpdateInfo } from '../../api/UpdateInfo';
import { ImgAvatar } from './ImgAvatar';
import { AreaUserData } from './AreaUserData';
import { queryClient } from "../../main";
import { AvatarChangeList } from './AvatarChangeList';

import "./AccountPage.css"

const emailRegex: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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
        onSuccess: async (updatedData) => {
            queryClient.setQueryData<UserProfile>(['userInfo', updatedData.id], (prev) =>
                prev ? { ...prev, ...updatedData } : updatedData
            );
            await queryClient.invalidateQueries({ queryKey: ['userInfo'] });
        },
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
        const trimmed = text.trim();
        if (!trimmed || data.nickname === trimmed) return;

        await updateUserMutation.mutateAsync({
            id: data.id,
            nickname: trimmed,
            email: data.email,
            phone: data.phone,
            avatar: data.avatar ?? null,
        });
    };

    const handleEmailChange = async (text: string) => {
        if (!data) return;
        const trimmed = text.trim();
        if (!trimmed || data.email === trimmed) return;

        await updateUserMutation.mutateAsync({
            id: data.id,
            nickname: data.nickname,
            email: trimmed,
            phone: data.phone,
            avatar: data.avatar ?? null,
        });
    };

    const handlephoneChange = async (text: string) => {
        if (!data) return;
        const trimmed = text.trim();
        if (!trimmed || data.phone === trimmed) return;

        await updateUserMutation.mutateAsync({
            id: data.id,
            nickname: data.nickname,
            email: data.email,
            phone: trimmed,
            avatar: data.avatar ?? null,
        });
    };

    const updateAvatar = async (avatarId: string) => {
        if (!data) return;
        const trimmed = avatarId.trim();
        if (!trimmed || data.avatar === trimmed) {
            setAvatarEdit(false);
            return;
        }

        await updateUserMutation.mutateAsync({
            id: data.id,
            nickname: data.nickname,
            email: data.email,
            phone: data.phone,
            avatar: trimmed,
        });

        setAvatarEdit(false);
    };

    return (
        <div className='account-page'>
            {isFetching && <p className="fetching">Оновлення...</p>}
            <div className='account-content'>
                <div className='account-avatar'>
                    <ImgAvatar path={data?.avatar} onEdit={setAvatarEdit} />
                    <p className='account-registered'>Member since {data ? new Intl.DateTimeFormat('uk-UA').format(new Date(data.registeredAt)) : ''}</p>
                </div>
                {!isAvatarEdit ?
                    <div className='account-fields'>
                        <AreaUserData
                            value={data?.nickname ?? "Nickname"}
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
                    <AvatarChangeList id={data?.avatar} setId={updateAvatar} />
                }
            </div>
        </div>
    );
}

