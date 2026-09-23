import { checkUser, UserInterface } from '@/app/lib/user'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import React, { useEffect, useState } from 'react'

const CheckUser = () => {
    const [user, setUser] = useState<UserInterface>()

    useEffect(() => {
        const getUser = async () => {
            const data = await checkUser()
            setUser(data)
        }
        getUser()
    }, [])
    if (!user) {
        return (
            <p>Authentication Failed</p>
        )
    }
    return (
        <main className=' p-2 rounded-xl shadow border border-neutral-200 flex justify-center items-center gap-4 w-fit'>
            <Avatar size='lg'>
                <AvatarFallback>
                    {user.username[0].toUpperCase()}{user.username[1].toUpperCase()}
                </AvatarFallback>
            </Avatar>
            <div className="">
                <p>Username : {user.username}</p>
                <p>Role : {user.role}</p>
                <p>Name : {user.name}</p>
            </div>
        </main>
    )
}

export default CheckUser

