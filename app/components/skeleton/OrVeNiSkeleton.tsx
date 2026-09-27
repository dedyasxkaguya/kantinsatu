import { diffForHuman } from '@/app/lib/time'
import { Button } from '@/components/ui/button'
import { PhoneOutgoingIcon, SquarePenIcon } from 'lucide-react'
import React from 'react'

const OrVeNiSkeleton = () => {
    return (
        <div className=" flex justify-between animate-pulse">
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
}

export default OrVeNiSkeleton