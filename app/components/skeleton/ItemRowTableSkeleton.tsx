
import { diffForHuman } from '@/app/lib/time'
import { Button } from '@/components/ui/button'
import { TableCell, TableRow } from '@/components/ui/table'
import { CalendarClockIcon, SquarePenIcon, Trash2Icon } from 'lucide-react'
import React from 'react'

const ItemTableRowSkeleton = () => {
    return (
        <TableRow className=' animate-pulse'>
            <TableCell className=''>
                <Button size={'xs'} variant={'secondary'} className={' text-neutral-200 bg-neutral-200 rounded'}>
                    <SquarePenIcon />
                </Button>
            </TableCell>
            <TableCell
                className=' max-w-[64dvw]'>
                <div className=' max-w-full text-ellipsis truncate text-xs flex justify-start items-center gap-4'>
                    <img src="https://placehold.co/400?text=..." alt="" className=' h-8 aspect-video object-cover rounded text-neutral-200 bg-neutral-200 rounded' />
                    <div className=" w-full flex flex-col gap-1 justify-center items-start">
                        <p className=' m-0 text-neutral-200 bg-neutral-200 rounded'>Kimpul</p>
                        <p className=' font-light text-neutral-200 bg-neutral-200 rounded'>
                            <CalendarClockIcon size={'8px'} className=' inline me-1' />
                            <span className=' text-[8px]'>{diffForHuman(new Date())}</span>
                        </p>
                    </div>
                </div>
            </TableCell>
            <TableCell className=' flex justify-center gap-2'>
                <Button className={' text-neutral-200 bg-neutral-200 rounded'} variant={'destructive'} size={'xs'}>
                    <Trash2Icon />
                </Button>
            </TableCell>
        </TableRow>
    )
}

export default ItemTableRowSkeleton