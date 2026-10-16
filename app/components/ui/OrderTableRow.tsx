import { handleButtonHref } from '@/app/lib/external'
import { OrderInterface } from '@/app/lib/order'
import { diffForHuman } from '@/app/lib/time'
import { Button } from '@/components/ui/button'
import { TableCell, TableRow } from '@/components/ui/table'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { CalendarClockIcon, CheckCircleIcon, InfoIcon, SquarePenIcon, Trash2Icon, XCircleIcon } from 'lucide-react'
import { usePathname } from 'next/navigation'
import React from 'react'

interface OrderTableRowInterface {
    a: OrderInterface
    deletedItem: OrderInterface | null
}

const OrderTableRow = ({ a, deletedItem, }: OrderTableRowInterface) => {

    const path = usePathname()

    if (a.itemId) {

        return (
            <TableRow className={`${deletedItem?._id == a._id ? " opacity-50" : ""}`}>
                <TableCell
                    className=' max-w-[64dvw]'
                    onClick={()=>handleButtonHref(`/order/${a._id}`, path)}>
                    <div className=' max-w-full text-ellipsis truncate text-xs flex justify-start items-center gap-4'>
                        <img src={a.itemId.photo} alt="" className=' h-8 aspect-video object-cover rounded' />
                        <div className=" w-full flex flex-col justify-center items-start">
                            <p className=' m-0 font-semibold'>{a.name}</p>
                            <p className=' m-0'>{a.itemId.name}</p>
                            <p className=' text-neutral-400 font-light'>
                                <CalendarClockIcon size={'8px'} className=' inline me-1' />
                                <span className=' text-[8px]'>{diffForHuman(a.updatedAt)}</span>
                            </p>
                        </div>
                    </div>
                </TableCell>
                {/* <TableCell className=' text-xs'>{a.qty}</TableCell> */}
                <TableCell className=' flex justify-center gap-2 items-center h-full'>
                    <div className={`p-1 rounded-xl text-center w-fit
                                            ${a.status == "pending"
                            ? " text-warning bg-orange-100" : a.status == "approved"
                                ? " text-success bg-green-100" : " text-destructive bg-red-100"}`}>
                        {a.status == "pending"
                            ? <InfoIcon className=' text-warning' size={'16px'} />
                            : a.status == "approved"
                                ? <CheckCircleIcon className=' text-success' size={'16px'} />
                                : <XCircleIcon className=' text-destructive' size={'16px'} />}
                    </div>
                </TableCell>
            </TableRow>
        )
    }
}

export default OrderTableRow