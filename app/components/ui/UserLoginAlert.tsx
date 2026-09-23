import { UserInterface } from '@/app/lib/user'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { cn } from '@/lib/utils'
import { CheckCircleIcon } from 'lucide-react'
import React from 'react'

interface UserAlertInterface {
    className: string
    variant: variantEnum
    data:UserInterface | null
}

export enum variantEnum {
    success = "success",
    invalid = "invalid"

}

const UserLoginAlert = ({ className, variant, data }: UserAlertInterface) => {
    if (variant == "success") {
        return (
            <main className={cn('grid w-full max-w-fit items-start gap-4 z-10', className)}>
                <Alert className=' bg-green-100'>
                    <CheckCircleIcon />
                    <AlertTitle className=' text-green-600'>
                        Login successfull
                    </AlertTitle>
                    <AlertDescription>
                        Welcome back {data?.name} (@{data?.username})
                    </AlertDescription>
                </Alert>
            </main>
        )
    }else if (variant == "invalid") {
        return (
            <main className={cn('grid w-full max-w-fit items-start gap-4 z-10', className)}>
                <Alert className=' bg-red-100'>
                    <CheckCircleIcon />
                    <AlertTitle className=' text-red-600'>
                        Login Error
                    </AlertTitle>
                    <AlertDescription>
                        Invalid Username or Password
                    </AlertDescription>
                </Alert>
            </main>
        )
    }
}

export default UserLoginAlert