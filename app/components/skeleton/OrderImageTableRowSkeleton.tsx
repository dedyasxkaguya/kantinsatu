import { diffForHuman } from '@/app/lib/time'
import { TableCell, TableRow } from '@/components/ui/table'
import { CalendarClockIcon, XCircleIcon } from 'lucide-react'
import React from 'react'

const OrderImageTableRowSkeleton = () => {
    return (
        <TableRow className={``}>
            <TableCell
                className=' max-w-[64dvw] animate-pulse'>
                <div className=' max-w-full text-ellipsis truncate text-xs flex justify-start items-center gap-4'>
                    <img src={'https://placehold.co/400?text=...'} alt="" className=' h-10 aspect-video object-cover text-neutral-200 bg-neutral-200 rounded' />
                    <div className=" w-full flex flex-col justify-center items-start gap-1">
                        <p className=' m-0 font-semibold text-neutral-200 bg-neutral-200 rounded'>Haexchan</p>
                        <p className=' m-0 text-neutral-200 bg-neutral-200 rounded'>Kimpul</p>
                        <p className=' font-light text-neutral-200 bg-neutral-200 rounded'>
                            <CalendarClockIcon size={'8px'} className=' inline me-1' />
                            <span className=' text-[8px]'>{diffForHuman(new Date())}</span>
                        </p>
                    </div>
                </div>
            </TableCell>
            {/* <TableCell className=' text-xs'>{a.qty}</TableCell> */}
            <TableCell className=' flex justify-center gap-2 items-center h-full'>
                <div className={`p-1 text-center w-fit text-neutral-200 bg-neutral-200 rounded`}>
                    <XCircleIcon className=' ' size={'16px'} />
                </div>
            </TableCell>
        </TableRow>
    )
}

export default OrderImageTableRowSkeleton