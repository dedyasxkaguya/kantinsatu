import { formatCurrency } from '@/app/lib/currency'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { EllipsisIcon } from 'lucide-react'
import React from 'react'

const PriceTrafficSkeleton = () => {
    return (
        <>
            <Card className='col-span-2 row-span-2 flex flex-col justify-evenly bg-neutral-100 animate-pulse'>
                <CardHeader>
                    <CardTitle className=' text-neutral-400 bg-neutral-400 rounded w-full'>
                        <p>Price Traffic</p>
                    </CardTitle>
                    <CardDescription className=' text-neutral-400 bg-neutral-400 rounded w-full'>
                        <p className=' text-xs'>{"SMKN 1 Jakarta"}</p>
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <section className="flex flex-col gap-2 w-full">
                        <div className="flex justify-between items-center text-sm text-neutral-400 bg-neutral-400 rounded w-full">
                            <p className="font-medium text-neutral-400">Avg.</p>
                            <p className="">{formatCurrency(15000)}</p>
                        </div>
                        <div className="flex justify-between items-start gap-2 text-neutral-400 bg-neutral-400 rounded w-full">
                            <p className="font-medium text-neutral-400 text-sm shrink-0">Min.</p>
                            <div className="flex flex-col items-end min-w-0 flex-1">
                                <p className=" text-sm">{formatCurrency(15000)}</p>
                                <p className="text-xs truncate w-full text-right" title={''}>
                                    Kimpul
                                </p>
                            </div>
                        </div>
                        <div className="flex justify-between items-start gap-2 text-neutral-400 bg-neutral-400 rounded w-full">
                            <p className="font-medium text-neutral-400 text-sm shrink-0">Max.</p>
                            <div className="flex flex-col items-end min-w-0 flex-1">
                                <p className=" text-sm">{formatCurrency(15000)}</p>
                                <p className="text-xs truncate w-full text-right" title={'Kimpul'}>
                                    Kimpul
                                </p>
                            </div>
                        </div>
                    </section>
                </CardContent>
            </Card>
            <Card className=' col-span-2 bg-neutral-100 animate-pulse'>
                <CardHeader>
                    <CardTitle className=' text-neutral-400 bg-neutral-400 rounded'>
                        Lowest Price
                    </CardTitle>
                </CardHeader>
                <CardContent className=' flex'>
                    <div className=" flex flex-col w-full">
                        <div className=" flex justify-between items-center gap-2 text-neutral-400 bg-neutral-400 rounded w-fit">
                            <p className=' text-left text-ellipsis truncate w-full'>Kimpul</p>
                            <div className=" rounded-full p-1">
                                <EllipsisIcon size={'12px'} />
                            </div>
                        </div>
                        <p className=' text-neutral-400 bg-neutral-400 rounded w-fit mt-2'>{formatCurrency(15000)}</p>
                    </div>
                </CardContent>
            </Card>
            <Card className=' col-span-2 bg-neutral-100 animate-pulse'>
                <CardHeader>
                    <CardTitle className=' text-neutral-400 bg-neutral-400 rounded w-fit'>
                        Highest Price
                    </CardTitle>
                </CardHeader>
                <CardContent className=' flex'>
                    <div className=" flex flex-col w-full">
                        <div className=" flex justify-between items-center gap-2 text-neutral-400 bg-neutral-400 rounded w-fit">
                            <p className=' text-left text-ellipsis truncate w-full'>Kimpul</p>
                            <div className=" rounded-full p-1">
                                <EllipsisIcon size={'12px'} />
                            </div>
                        </div>
                        <p className=' text-neutral-400 bg-neutral-400 rounded w-fit mt-2'>{formatCurrency(15000)}</p>
                    </div>
                </CardContent>
            </Card>
        </>
    )
}

export default PriceTrafficSkeleton