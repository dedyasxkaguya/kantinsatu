'use client'

import React, { useEffect, useState } from 'react'
import AddForm from './AddForm'
import { checkUser, UserInterface } from '@/app/lib/user'
import Unauthorized from '@/app/components/ui/Unauthorized'

const Page = () => {
    const [data, setData] = useState<UserInterface>()
    useEffect(() => {
        const check = async () => {
            const response = await checkUser()
            const data = response
            setData(data)
            console.log(data?.role)
        }
        check()
    }, [])
    if (data?.role == "user" || !data) {
        return (
            <Unauthorized />
        )
    } else if (data?.role == "admin" || data?.role == "vendor") {

        return (
            <main className=' w-dvw h-dvh flex justify-center py-12'>
                <AddForm user={data} />
            </main>
        )
    }
}

export default Page