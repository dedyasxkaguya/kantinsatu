import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { EllipsisIcon } from 'lucide-react'
import React from 'react'


const ItemDataSkeleton = () => {
    return (
        <>
            {
                Array.from({ length: 4 }).map((a, index) => {
                    return (
                        <Card key={index} className=' col-span-2 animate-pulse'>
                            <CardHeader>
                                <CardTitle className=' flex justify-between items-center gap-2 text-neutral-400 bg-neutral-400 rounded'>
                                    <p>Kimpul</p>
                                    <div className=" rounded-full p-1">
                                        : <EllipsisIcon size={'12px'} />
                                    </div>
                                </CardTitle>
                                <CardDescription className=' text-neutral-400 bg-neutral-400 rounded w-fit'>15 Item</CardDescription>
                            </CardHeader>
                        </Card>
                    )
                })
            }
        </>
    )
}

export default ItemDataSkeleton