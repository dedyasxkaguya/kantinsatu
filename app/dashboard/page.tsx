'use client'

import React, { useEffect, useState } from 'react'
import { checkUser, UserInterface } from '../lib/user'
import AdminDashboard from './AdminDashboard'
import VendorDashboard from './VendorDashboard'
import Unauthorized from '../components/ui/Unauthorized'

const Page = () => {
    const [user, setUser] = useState<UserInterface>()

    useEffect(() => {
        const getUser = async () => {
            const data = await checkUser()
            setUser(data)
        }
        getUser()
    },[])

    if (user?.role == "admin") {
        return (
            <AdminDashboard user={user} />
        )   
    } else if (user?.role == "vendor") {
        return (
            <VendorDashboard user={user} />
        )
    } else {
        return (
            <Unauthorized />
        )
    }
}

export default Page