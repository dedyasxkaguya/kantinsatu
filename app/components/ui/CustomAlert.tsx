import { Alert } from '@/components/ui/alert'
import { cn } from '@/lib/utils'
import React from 'react'

interface UserAlertInterface {
    className: string
    variant: variantEnum
    children:React.ReactNode
}

export enum variantEnum {
    success = "success",
    invalid = "invalid"

}

const CustomAlert = ({ className, variant, children }: UserAlertInterface) => {
    if (variant == "success") {
        return (
            <main className={cn('grid w-full max-w-fit items-start gap-4 z-10 transition-all duration-700 ease-in-out', className)}>
                <Alert className=' bg-green-50 text-green-600'>
                    {children}
                </Alert>
            </main>
        )
    }else if (variant == "invalid") {
        return (
            <main className={cn('grid w-full max-w-fit items-start gap-4 z-10 transition-all duration-700 ease-in-out', className)}>
                <Alert className=' bg-red-50 text-red-600'>
                    {children}
                </Alert>
            </main>
        )
    }
}

export default CustomAlert