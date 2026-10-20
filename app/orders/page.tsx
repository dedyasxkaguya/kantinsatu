'use client'

import React, { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { CheckCircleIcon, CircleArrowDownIcon, CircleArrowUpIcon, InfoIcon, PhoneIcon, TableIcon, Trash2Icon, XCircleIcon } from 'lucide-react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { formatDayAndmonthShort } from '../lib/time'
import { SortKey } from '../vendor/orders/page'
import { fetchOrders } from '../lib/order'
import { handleButtonHref } from '../lib/external'
import { userOrderInterface } from '../lib/userOrder'
import { usePathname } from 'next/navigation'

const Page = () => {

    const [data, setData] = useState<userOrderInterface[]>()
    const [sorteddata, setSortedData] = useState<userOrderInterface[]>()
    const [activeSort, setActiveSort] = useState<SortKey | null>(null);

    const [isAsc, setIsAsc] = useState<boolean>(true);

    const path = usePathname()

    useEffect(() => {
        const getData = async () => {
            const res = await fetchOrders()
            setData(await res)
            // const sorted = res.sort((a,b)=>{
            //     return new Date(b.orderId.createdAt).getTime() - new Date(a.orderId.createdAt).getTime()
            // })
            setSortedData(res)
        }
        getData()
    }, [])

    const handleSort = (key: SortKey) => {
        let nextIsAsc = true;

        if (activeSort === key) {
            nextIsAsc = !isAsc;
        }

        setActiveSort(key);
        setIsAsc(nextIsAsc);

        if (!data) return;

        const sorted = [...data].sort((a, b) => {
            if (key === 'name') {
                const valA = a.orderId.name;
                const valB = b.orderId.name;
                return nextIsAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
            }

            if (key === 'item') {
                const valA = a.orderId.itemId.name;
                const valB = b.orderId.itemId.name;
                return nextIsAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
            }

            // Jika key adalah 'date' / updatedAt
            const timeA = new Date(a.orderId.updatedAt).getTime();
            const timeB = new Date(b.orderId.updatedAt).getTime();
            return nextIsAsc ? timeA - timeB : timeB - timeA;
        });

        setSortedData(sorted);

        setSortedData(sorted);
    };

    const tableHeadObjectArr = [
        {
            label: 'Name',
            key: 'name' as SortKey,
            sortable: true,
        },
        {
            label: 'Item',
            key: 'item' as SortKey,
            sortable: true,
        },
        {
            label: 'Date',
            key: 'date' as SortKey,
            sortable: true,
        },
        {
            label: 'Del',
            key: null,
            sortable: false,
        },
    ];

    return (
        <main className=' p-4'>
            <section className=' flex flex-col justify-center items-center gap-4'>
                <div className=" flex justify-between items-center w-full">
                    <Button className=" flex gap-2 items-center" variant={'outline'} disabled>
                        <TableIcon size={'16px'} />
                        <p>Manage Orders</p>
                    </Button>
                </div>
                <div className="">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                {tableHeadObjectArr.map((a, index) => {
                                    return (
                                        <TableHead key={index} className={`capitalize text-sm 
                                        ${a.label == "name" ? " col-span-2" : ""}`}>
                                            <Button
                                                onClick={() => a.key && handleSort(a.key)}
                                                variant={'ghost'}
                                                className={'group'} >
                                                {a.label}
                                                {activeSort === a.key && a.label !== "Del" && (
                                                    isAsc ? (
                                                        <CircleArrowUpIcon className="opacity-100 transition-all duration-300" />
                                                    ) : (
                                                        <CircleArrowDownIcon className="opacity-100 transition-all duration-300" />
                                                    )
                                                )}
                                                {activeSort !== a.key && a.sortable && a.label !== "Del" && (
                                                    <CircleArrowDownIcon className="opacity-0 group-hover:opacity-50 transition-all duration-300" />
                                                )}
                                            </Button>
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {!sorteddata && (
                                <TableRow>
                                    <TableCell colSpan={4}>
                                        Belum Ada Pesanan
                                    </TableCell>
                                </TableRow>
                            )}
                            {sorteddata && sorteddata.map((a, index) => {
                                if (a.orderId.itemId) {
                                    return (
                                        <TableRow key={index}>
                                            <TableCell className=' max-w-[24dvw] text-ellipsis truncate text-xs flex justify-start items-center gap-2 h-full'
                                                onClick={() => handleButtonHref(`/ordered/${a.orderId._id}`, path)}>
                                                <div className={`p-1 rounded-xl text-center w-fit
                                            ${a.orderId.status == "pending"
                                                        ? " text-warning bg-orange-100" : a.orderId.status == "approved"
                                                            ? " text-success bg-green-100" : " text-destructive bg-red-100"}`}>
                                                    {a.orderId.status == "pending"
                                                        ? <InfoIcon className=' text-warning' size={'8px'} />
                                                        : a.orderId.status == "approved"
                                                            ? <CheckCircleIcon className=' text-success' size={'8px'} />
                                                            : <XCircleIcon className=' text-destructive' size={'8px'} />}
                                                </div>
                                                <p className=' text-ellipsis truncate'>{a.orderId.name}</p>
                                            </TableCell>
                                            <TableCell className=' max-w-[24dvw] text-ellipsis truncate text-xs'
                                                onClick={() => handleButtonHref(`/ordered/${a.orderId._id}`, path)}>
                                                {a.orderId.itemId.name}
                                            </TableCell>
                                            <TableCell className=' text-ellipsis truncate text-xs text-center w-fit'
                                                onClick={() => handleButtonHref(`/ordered/${a.orderId._id}`, path)}>
                                                {formatDayAndmonthShort(a.orderId.updatedAt)}
                                            </TableCell>
                                            <TableCell className=' flex justify-center gap-2'>
                                                <Button className={''} variant={'destructive'} size={'xs'}>
                                                    <Trash2Icon />
                                                </Button>
                                                <Button className={''} variant={'success'} size={'xs'}
                                                    onClick={() => handleButtonHref(`https://wa.me/+62${a.orderId.contact}`, path)}>
                                                    <PhoneIcon />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    )
                                }
                            })}
                        </TableBody>
                    </Table>
                </div>
            </section>
        </main>
    )
}

export default Page