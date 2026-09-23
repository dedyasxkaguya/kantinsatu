import { cn } from '@/lib/utils'
import React from 'react'

interface ModalInterface {
    className?: string
    children?: React.ReactNode
}

const Modal = ({ children, className }: ModalInterface) => {
    return (
        <main className={cn(
            'w-fit h-fit bg-neutral-100/80 backdrop-blur-2xl rounded-2xl shadow p-2 middle-top fixed border border-neutral-200 transition-all duration-300 ease-in'
            , className
        )}>
            {children}
        </main>
    )
}

export default Modal