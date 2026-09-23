import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import React from 'react'

interface UpModalInterface {
    width: number
    children: React.ReactNode
    classAttribute: string
}

const UpModal = ({ width, children, classAttribute }: UpModalInterface) => {
    return (
        <main className={`h-fit bg-neutral-100/80 rounded-4xl shadow fixed bottom-4 p-2 z-20 mx-auto middle backdrop-blur-xl border border-neutral-200 transition-all duration-500 ease-in-out
        ${classAttribute}`}
            style={{ width: `${width}dvw` }}>
            {children}
        </main>
    )
}

export default UpModal