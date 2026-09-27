import { diffForHuman } from '@/app/lib/time'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PhoneOutgoingIcon, SquarePenIcon } from 'lucide-react'
import React from 'react'

const VendorCatalogSkeleton = () => {

    return (
        <Card className=' col-span-4'>
            <CardHeader>
                <CardTitle>
                    Vendor{"'"}s Catalog
                </CardTitle>
            </CardHeader>
            <CardContent className=' max-h-[24dvh] overflow-y-scroll'>
                <section className=' flex flex-col gap-4'>
                    {Array.from({ length: 6 }).map((a, index) => {
                        return (
                            <div className=" flex justify-between animate-pulse" key={index}>
                                <div className=" flex gap-2 items-center">
                                    <Button variant={'secondary'} size={'xs'} className={' text-transparent bg-neutral-400 w-fit rounded-xl h-full'}>
                                        <SquarePenIcon />
                                    </Button>
                                    <div className=" text-transparent bg-neutral-400 w-full rounded-xl">
                                        <p>X-Kimpul</p>
                                        <p className=' text-[8px]'>{diffForHuman(new Date())}</p>
                                    </div>
                                </div>
                                <div className=" p-1 px-4 flex gap-2 items-center text-transparent bg-neutral-400 w-fit rounded-xl">
                                    <PhoneOutgoingIcon size={'12px'} />
                                    <p className=' text-sm'>081211005944</p>
                                </div>
                            </div>
                        )
                    })}
                </section>
            </CardContent>
        </Card>
    )
}

export default VendorCatalogSkeleton