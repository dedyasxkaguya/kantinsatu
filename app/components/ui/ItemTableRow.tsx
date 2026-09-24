import { ItemInterface } from '@/app/lib/items'
import { diffForHuman } from '@/app/lib/time'
import { Button } from '@/components/ui/button'
import { TableCell, TableRow } from '@/components/ui/table'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { CalendarClockIcon, SquarePenIcon, Trash2Icon } from 'lucide-react'
import React from 'react'

interface ItemTableRowInterface {
    a: ItemInterface
    deletedItem: ItemInterface | null
    show: (a: ItemInterface) => void
    handlePage: (a: string) => void
    handleShowDelete: (a: ItemInterface) => void
}

const ItemTableRow = ({ a, deletedItem, show, handlePage, handleShowDelete }: ItemTableRowInterface) => {
    return (
        <TableRow className={`${deletedItem?._id == a._id ? " opacity-50" : ""}`}>
            <TableCell className=''>
                <Button size={'xs'} variant={'secondary'}
                    onClick={() => show(a)}>
                    <SquarePenIcon />
                </Button>
            </TableCell>
            <TableCell
                onClick={() => handlePage(a._id)}
                className=' max-w-[64dvw]'>
                <Tooltip>
                    <TooltipTrigger className={''}>
                        <div className=' max-w-full text-ellipsis truncate text-xs flex justify-start items-center gap-4'>
                            <img src={a.photo} alt="" className=' h-6 aspect-video object-cover rounded' />
                            <div className=" w-full flex flex-col justify-center items-start">
                                <p className=' m-0'>{a.name}</p>
                                <p className=' text-neutral-400 font-light'>
                                    <CalendarClockIcon size={'8px'} className=' inline me-1' />
                                    <span className=' text-[8px]'>{diffForHuman(a.updatedAt)}</span>
                                </p>
                            </div>
                        </div>
                    </TooltipTrigger>
                    <TooltipContent side='right' className={'mx-4'}>
                        <p>Go to Item{"'"}s page</p>
                    </TooltipContent>
                </Tooltip>
            </TableCell>
            {/* <TableCell className=' text-xs'>{a.qty}</TableCell> */}
            <TableCell className=' flex justify-center gap-2'>
                <Button className={''} variant={'destructive'} size={'xs'} onClick={() => handleShowDelete(a)}>
                    <Trash2Icon />
                </Button>
            </TableCell>
        </TableRow>
    )
}

export default ItemTableRow