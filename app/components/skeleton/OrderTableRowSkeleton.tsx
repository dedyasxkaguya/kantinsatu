import { formatDayAndmonthShort } from '@/app/lib/time'
import { Button } from '@/components/ui/button'
import { TableCell, TableRow } from '@/components/ui/table'
import { PhoneIcon, Trash2Icon, XCircleIcon } from 'lucide-react'
import React from 'react'

const OrderTableRowSkeleton = () => {
    return (
        <TableRow
            className={` animate-pulse`}>
            <TableCell className=' max-w-[24dvw] text-ellipsis truncate text-xs flex justify-start items-center gap-2 h-full'>
                <div className={`p-1 text-center w-fit text-neutral-200 bg-neutral-200 rounded `}>
                    <XCircleIcon className='' size={'8px'} />
                </div>
                <p className=' text-ellipsis truncate text-neutral-200 bg-neutral-200 rounded'>Haecxhan</p>
            </TableCell>
            <TableCell className=' max-w-[24dvw] text-ellipsis truncate text-xs'>
                <p className=' text-neutral-200 bg-neutral-200'>kimpul</p>
            </TableCell>
            <TableCell className=' text-ellipsis truncate text-xs text-center w-fit'>
                <p className=' text-neutral-200 bg-neutral-200 rounded'>{formatDayAndmonthShort(new Date())}</p>
            </TableCell>
            <TableCell className=' flex justify-center gap-2'>
                <Button className={' text-neutral-200 bg-neutral-200 rounded'} variant={'destructive'} size={'xs'}>
                    <Trash2Icon />
                </Button>
                <Button className={' text-neutral-200 bg-neutral-200 rounded'} variant={'success'} size={'xs'}>
                    <PhoneIcon />
                </Button>
            </TableCell>
        </TableRow>
    )
}

export default OrderTableRowSkeleton