import { formatCurrency } from '@/app/lib/currency'
import { diffForHuman } from '@/app/lib/time'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { HeartIcon } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
const ItemCardSkeleton = () => {

    return (
        <Card className=' overflow-hidden py-0 rounded-2xl gap-0! animate-pulse'>
            <section className=" rounded-t-2xl overflow-hidden relative">
                <Button className={' p-0 m-0 gap-0 overflow-hidden w-full h-full object-cover rounded-none border-none'} variant={'custom'}>
                    <img src={"https://placehold.co/400?text=..."} alt=""
                        className=' aspect-video w-full h-full object-cover bg-neutral-200 transition-all duration-300 hover:scale-105' />
                </Button>
                <div className=" absolute bg-neutral-q20 text-neutral-200 p-1 px-3 rounded-full top-2 left-2 z-10 w-fit text-xs backdrop-blur-sm shadow backdrop-brightness-105">
                    Lorem
                </div>
                <Button className=" absolute bg-neutral-q20 text-neutral-200 p-1 px-3 rounded-full top-2 right-2 z-10 w-fit text-xs backdrop-blur-sm shadow backdrop-brightness-105 border-0! hover:opacity-80! disabled:bg-neutral-100/80 disabled:backdrop-blur-lg! disabled:opacity-100!"
                    size={'icon-xs'}>
                    <HeartIcon/>
                </Button>
            </section>
            <Link href={''}
                className={' h-fit w-full flex flex-col items-start p-2'}>
                <CardContent className=' p-0! py-2! m-0! text-left flex flex-col gap-2'>
                    <p className='m-0 overflow-hidden text-ellipsis bg-neutral-200 text-neutral-200 w-fit rounded'>
                        Lorem, ipsum dolor.
                    </p>
                    <p className=' text-xs text-neutral-200 bg-neutral-200 w-fit rounded'>
                        <span>{formatCurrency(15000)}</span>
                        <span className=' mx-1 text-[8px]'>- Lorem, ipsum.</span>
                    </p>
                    <span className=' text-neutral-200 bg-neutral-200 text-[8px] w-fit rounded'>
                        {diffForHuman(new Date())}
                    </span>
                </CardContent>
            </Link>
        </Card>
    )
}

export default ItemCardSkeleton