'use client'

import OrderModal from '@/app/components/layout/OrderModal'
import OrderTableRowSkeleton from '@/app/components/skeleton/OrderTableRowSkeleton'
import CustomAlert from '@/app/components/ui/CustomAlert'
import { variantEnum } from '@/app/components/ui/UserLoginAlert'
import { AdminDashboardData, getDashboardData } from '@/app/lib/admin'
import { handleButtonHref } from '@/app/lib/external'
import { deleteOrder, OrderInterface, updateOrderApprove, updateOrderReject } from '@/app/lib/order'
import { formatDayAndmonthShort } from '@/app/lib/time'
import { checkUser, UserInterface } from '@/app/lib/user'
import { AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { CheckCircleIcon, CircleArrowDownIcon, CircleArrowUpIcon, InfoIcon, PhoneIcon, Trash2Icon, XCircleIcon } from 'lucide-react'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

export type SortKey = 'name' | 'item' | 'date';

const Page = () => {

    const [user, setUser] = useState<UserInterface>()
    const [data, setdata] = useState<AdminDashboardData>()
    const [sorteddata, setSortedData] = useState<OrderInterface[]>()
    const [selectedItem, setSelectedItem] = useState<OrderInterface | null>()
    const [deletedItem, setDeletedItem] = useState<OrderInterface | null>()
    const [activeSort, setActiveSort] = useState<SortKey | null>(null);

    const [apiHit, setHitCount] = useState<number>(0)
    const [pendingCount, setPendingCount] = useState<number>(0)
    const [isShow, setShow] = useState<boolean>(false)
    const [load, setLoad] = useState<boolean>(false)
    const [success, setSuccess] = useState<boolean>(false)
    const [isAsc, setIsAsc] = useState<boolean>(true);

    const path = usePathname()

    useEffect(() => {
        const getUser = async () => {
            const data = await checkUser()

            if (data) setUser(data)
        }
        const getAdminData = async () => {
            const data = await getDashboardData()
            if (data) {
                setPendingCount(0)
                setdata(data.data)
                const sorted = data.data.orders.sort((a,b)=>{
                    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
                })
                setSortedData(sorted)
                data.data.orders.map((a) => {
                    if (a.status === "pending") {
                        setPendingCount((pendingCount) => pendingCount + 1)
                    }
                })
            }
        }
        getUser()
        getAdminData()
    }, [apiHit])


    const handleShowDelete = async (item: OrderInterface) => {
        setDeletedItem(item)
    }

    const handleCloseDelete = () => {
        setDeletedItem(null)
    }

    const handleDelete = async (item: OrderInterface) => {
        const data = await deleteOrder(item._id)
        setDeletedItem(item)
        if (data) {
            setTimeout(() => {
                setHitCount((prev) => prev + 1)
            }, 500);
            setTimeout(() => {
                setDeletedItem(null)
            }, 700);
        }
    }

    const show = (data: OrderInterface) => {
        setSelectedItem(data)
        setShow(true)
    }

    const close = () => {
        setSelectedItem(null)
        setShow(false)
    }

    const handleApprove = async (id: string) => {
        setLoad(true)
        if (id) {
            const res = await updateOrderApprove(id)
            if (res && res.status) {
                setSuccess(true)
                setTimeout(() => {
                    setLoad(false)
                    setHitCount(apiHit => apiHit += 1)
                    setSuccess(false)
                }, 500);
            } else {
                setTimeout(() => {
                    setLoad(false)
                }, 256);
            }
        } else {
            setTimeout(() => {
                setLoad(false)
            }, 256);
        }
        close()
    }

    const handleReject = async (id: string) => {
        setLoad(true)
        if (id) {
            const res = await updateOrderReject(id)
            if (res && res.status) {
                setSuccess(true)
                setTimeout(() => {
                    setLoad(false)
                    setHitCount(apiHit => apiHit += 1)
                    setSuccess(false)
                }, 500);
            } else {
                setTimeout(() => {
                    setLoad(false)
                }, 256);
            }
        } else {
            console.error("Something Wrong")
            setTimeout(() => {
                setLoad(false)
            }, 256);
        }
        close()
    }

    const handleSort = (key: SortKey) => {
        let nextIsAsc = true;

        if (activeSort === key) {
            nextIsAsc = !isAsc;
        }

        setActiveSort(key);
        setIsAsc(nextIsAsc);

        if (!data?.orders) return;

        const sorted = [...data.orders].sort((a, b) => {
            if (key === 'name') {
                const valA = a.name;
                const valB = b.name;
                return nextIsAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
            }

            if (key === 'item') {
                const valA = a.itemId.name;
                const valB = b.itemId.name;
                return nextIsAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
            }

            const timeA = new Date(a.updatedAt).getTime();
            const timeB = new Date(b.updatedAt).getTime();
            return nextIsAsc ? timeA - timeB : timeB - timeA;
        });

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
        <main className=' max-w-full'>
            <section className=' flex flex-col justify-center items-center gap-4'>
                <div className=" flex justify-between items-center w-full px-2">
                    <Button className=" flex gap-2 items-center" variant={'default'} disabled>
                        <p>Pesanan Hari Ini</p>
                    </Button>
                    <Button className=" flex gap-2 items-center" variant={'outline'}
                        onClick={() => handleButtonHref('/admin/orders/detail', path)}>
                        <p>Semua Pesanan</p>
                    </Button>
                </div>
                <div className="">
                    <section className=" grid grid-cols-2 gap-2 w-full">
                        <Card className=" flex flex-col justify-between items-center grow py-4
                        bg-transparent">
                            <div className=""></div>
                            <p className=' text-2xl font-semibold'>
                                {data?.orders.length ? data?.orders.length : 0}
                            </p>
                            <p>Semua Pesanan</p>
                        </Card>
                        <Card className=" flex flex-col justify-between items-center grow py-4
                        bg-transparent">
                            <div className=""></div>
                            <p className=' text-2xl font-semibold'>{pendingCount}</p>
                            <p>Menunggu Konfirmasi</p>
                        </Card>
                    </section>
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
                            {!sorteddata && Array.from({ length: 6 }).map((a, index) => {
                                return (
                                    <OrderTableRowSkeleton key={index} />
                                )
                            })}
                            {sorteddata && sorteddata.map((a, index) => {
                                if (new Date(a.updatedAt).getDate() === new Date().getDate()) {
                                    return (
                                        <TableRow key={index}
                                            className={` ${a._id === deletedItem?._id ? " opacity-50" : ""}`}>
                                            <TableCell className=' max-w-[24dvw] text-ellipsis truncate text-xs flex justify-start items-center gap-2 h-full'
                                                onClick={() => handleButtonHref(`/order/${a._id}`, path)}>
                                                <div className={`p-1 rounded-xl text-center w-fit
                                            ${a.status == "pending"
                                                        ? " text-warning bg-orange-100" : a.status == "approved"
                                                            ? " text-success bg-green-100" : " text-destructive bg-red-100"}`}>
                                                    {a.status == "pending"
                                                        ? <InfoIcon className=' text-warning' size={'8px'} />
                                                        : a.status == "approved"
                                                            ? <CheckCircleIcon className=' text-success' size={'8px'} />
                                                            : <XCircleIcon className=' text-destructive' size={'8px'} />}
                                                </div>
                                                <p className=' text-ellipsis truncate'>{a.name}</p>
                                            </TableCell>
                                            <TableCell className=' max-w-[24dvw] text-ellipsis truncate text-xs'
                                                onClick={() => handleButtonHref(`/order/${a._id}`, path)}>
                                                {a.itemId?.name}
                                            </TableCell>
                                            <TableCell className=' text-ellipsis truncate text-xs text-center w-fit'
                                                onClick={() => handleButtonHref(`/order/${a._id}`, path)}>
                                                {formatDayAndmonthShort(a.updatedAt)}
                                            </TableCell>
                                            {/* <TableCell className=' text-xs'>{a.qty}</TableCell> */}
                                            <TableCell className=' flex justify-center gap-2'>
                                                <Button className={''} variant={'destructive'} size={'xs'} onClick={() => handleShowDelete(a)}>
                                                    <Trash2Icon />
                                                </Button>
                                                <Button className={''} variant={'success'} size={'xs'}>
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
                {selectedItem && (
                    <OrderModal data={selectedItem} load={load} isShow={isShow} funcClose={close} funcDelete={handleDelete}
                        funcApproveItem={handleApprove} funcrejectItem={handleReject} />
                )}
                <CustomAlert className={`fixed bottom-4 transition-all duration-500 ${success ? " right-4" : " -right-96"}`} variant={variantEnum.success} >
                    <CheckCircleIcon />
                    <AlertTitle className=' text-green-600'>
                        Update Successfull
                    </AlertTitle>
                    <AlertDescription>
                        Saving changes on {selectedItem?.name}
                    </AlertDescription>
                </CustomAlert>
                <CustomAlert className={`fixed bottom-4 transition-all duration-500 ${deletedItem ? " right-4" : " -right-96"}`} variant={variantEnum.invalid} >
                    <InfoIcon />
                    <AlertTitle className=' text-red-600'>
                        Are You Sure
                    </AlertTitle>
                    <AlertDescription className=' flex flex-col'>
                        <div className="">
                            Deleting Item {deletedItem?.name}
                        </div>
                        {deletedItem && (
                            <div className=" flex gap-2 w-full">
                                <Button className={'grow'} size={'lg'} variant={'destructive'}
                                    onClick={() => handleDelete(deletedItem)}>
                                    Yes
                                </Button>
                                <Button className={'grow'} size={'lg'} variant={'outline'}
                                    onClick={() => handleCloseDelete()}>
                                    Cancel
                                </Button>
                            </div>
                        )}
                    </AlertDescription>
                </CustomAlert>
            </section>
        </main>
    )
}

export default Page