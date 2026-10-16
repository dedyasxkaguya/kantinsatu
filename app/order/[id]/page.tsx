'use client'

import CustomAlert from '@/app/components/ui/CustomAlert'
import { variantEnum } from '@/app/components/ui/UserLoginAlert'
import { formatCurrency } from '@/app/lib/currency'
import { getLastPage, goToLastPage } from '@/app/lib/external'
import { deleteOrder, findOrder, OrderInterface, updateOrderApprove, updateOrderReject } from '@/app/lib/order'
import { formatDayAndmonth } from '@/app/lib/time'
import { AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Field, FieldLabel } from '@/components/ui/field'
import { Textarea } from '@/components/ui/textarea'
import { BadgeInfoIcon, BoxesIcon, Calendar1Icon, CheckCircleIcon, ChevronLeftCircleIcon, CookieIcon, EllipsisIcon, GlassWaterIcon, GraduationCapIcon, InfoIcon, LoaderIcon, PhoneIcon, SaladIcon, TrashIcon, UserIcon, XCircleIcon } from 'lucide-react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'

const Page = () => {

    const [item, setItem] = useState<OrderInterface>()
    const [deletedItem, setDeletedItem] = useState<OrderInterface | null>()

    const [apiHit, setHitCount] = useState<number>(0)
    const [load, setLoad] = useState<boolean>(false)
    const [success, setSuccess] = useState<boolean>(false)

    const params = useParams()
    const { id } = params
    useEffect(() => {
        const getData = async () => {
            if (id) {
                const res = await findOrder(id.toString())
                const data = res?.data
                console.log(res)
                if (data) {
                    setItem(data)
                }
            }
        }
        getData()
    }, [apiHit])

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
    }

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
                window.location.href = '/dashboard'
            }, 500);
            setTimeout(() => {
                setDeletedItem(null)
            }, 700);
        }
    }

    return (
        <main className=" px-4 min-h-full">
            <div className=" flex justify-between items-center p-2">
                <Link className={' p-0! m-0! w-fit flex gap-2'} href={getLastPage()}>
                    <ChevronLeftCircleIcon className=" m-0" size={'20px'} />
                    <span>Detail Pemesanan</span>
                </Link>
                {item && (
                    <Button variant={'destructive'} size={'lg'} onClick={() => handleShowDelete(item)}>
                        <p>Delete</p>
                        <TrashIcon />
                    </Button>
                )}
            </div>
            {!item && (
                <section className="p-2 flex flex-col gap-2 bg-transparent shadow-none! border-0! mb-16">
                    <div className=" flex gap-2 p-2 rounded-xl bg-neutral-50 border border-neutral-200">
                        <img src={'https://placehold.co/400?text=...'} alt="" className=" aspect-square object-cover rounded-lg max-h-20" />
                        <div className=" flex flex-col gap-1 justify-center">
                            <p className=' text-neutral-200 bg-neutral-200 rounded w-fit'>Kimpul</p>
                            <p className=' text-sm text-neutral-200 bg-neutral-200 rounded w-fit'>{formatCurrency(15000)}</p>
                            <div className=" text-sm flex gap-2 items-center text-neutral-200 bg-neutral-200 rounded w-fit">
                                <p>Lainnya</p>
                                <div className=" rounded-full p-1 h-fit">
                                    <EllipsisIcon size={'12px'} />
                                </div>
                            </div>
                            <p></p>
                        </div>
                    </div>
                    <section className=" grid grid-cols-2 gap-2 p-2 rounded-xl bg-neutral-50 border border-neutral-200">
                        <div className=" col-span-2">
                            <p>Info Pemesan</p>
                        </div>
                        <div className=' flex items-center gap-2 text-neutral-200 bg-neutral-200 rounded w-fit'>
                            <UserIcon />
                            <p>Nama</p>
                        </div>
                        <p className=' text-neutral-200 bg-neutral-200 rounded w-fit'>Haexchan</p>
                        <div className=' flex items-center gap-2 text-neutral-200 bg-neutral-200 rounded w-fit'>
                            <PhoneIcon />
                            <p>No Telepon</p>
                        </div>
                        <p className=' text-neutral-200 bg-neutral-200 rounded w-fit'>081211005944</p>
                        <div className=' flex items-center gap-2 text-neutral-200 bg-neutral-200 rounded w-fit'>
                            <GraduationCapIcon />
                            <p>Kelas</p>
                        </div>
                        <p className=' uppercase text-neutral-200 bg-neutral-200 rounded w-fit'>XI - RPL</p>
                        <hr className='col-span-2 my-2' />
                        <Field className="col-span-2 ">
                            <FieldLabel className=' text-neutral-200 bg-neutral-200 rounded w-fit'>
                                Catatan
                            </FieldLabel>
                            <Textarea placeholder="" value={"Lorem ipsum dolor sit amet consectetur adipisicing elit."} disabled
                                className='text-neutral-200 bg-neutral-200 rounded w-fit disabled:text-neutral-200 disabled:bg-neutral-200 disabled:opacity-100' />
                        </Field>
                        <hr className='col-span-2 my-2' />
                        <div className=' flex items-center gap-2 text-neutral-200 bg-neutral-200 rounded w-fit'>
                                <Calendar1Icon />
                            <p>Tanggal</p>
                        </div>
                        <p className=' text-neutral-200 bg-neutral-200 rounded w-fit'>{formatDayAndmonth(new Date())}</p>
                        <div className=' flex items-center gap-2 text-neutral-200 bg-neutral-200 rounded w-fit'>
                                <BadgeInfoIcon />
                            <p>Status</p>
                        </div>
                        <p className=' capitalize text-neutral-200 bg-neutral-200 rounded w-fit'>Di-Ulti Saber</p>
                        <div className=' flex items-center gap-2 text-neutral-200 bg-neutral-200 rounded w-fit'>
                                <BoxesIcon />
                            <p>Jumlah</p>
                        </div>
                        <p className=' text-neutral-200 bg-neutral-200 rounded w-fit'>15 Pcs</p>
                        <Button className={' grow text-neutral-200 bg-neutral-200 rounded w-fit'} variant={'success'} size={'lg'}>
                            <CheckCircleIcon />
                            <p>Approve</p>
                        </Button>
                        <Button className={' grow text-neutral-200 bg-neutral-200 rounded w-fit'} variant={'destructive'} size={'lg'}>
                            <XCircleIcon />
                            <p>Reject</p>
                        </Button>
                    </section>
                </section>

            )}
            {item && (
                <section className="p-2 flex flex-col gap-2 bg-transparent shadow-none! border-0! mb-16">
                    <div className=" flex gap-2 p-2 rounded-xl bg-neutral-50 border border-neutral-200">
                        <img src={item.itemId.photo} alt="" className=" aspect-square object-cover rounded-lg max-h-20" />
                        <div className=" flex flex-col justify-center">
                            <p className=''>{item.itemId.name}</p>
                            <p className=' text-sm'>{formatCurrency(item.itemId.price)}</p>
                            <div className=" text-sm flex gap-2 items-center">
                                <p>{item.itemId.type}</p>
                                <div className=" rounded-full bg-green-100 text-green-600 p-1 h-fit">
                                    {item.itemId.type.toLowerCase() == "makanan"
                                        ? <SaladIcon size={'12px'} />
                                        : item.itemId.type.toLowerCase() == "minuman"
                                            ? <GlassWaterIcon size={'12px'} />
                                            : item.itemId.type.toLowerCase() == "snack"
                                                ? <CookieIcon size={'12px'} />
                                                : <EllipsisIcon size={'12px'} />}
                                </div>
                            </div>
                            <p></p>
                        </div>
                    </div>
                    <section className=" grid grid-cols-2 gap-2 p-2 rounded-xl bg-neutral-50 border border-neutral-200">
                        <div className=" col-span-2">
                            <p>Info Pemesan</p>
                        </div>
                        <div className=' flex items-center gap-2'>
                            <Button className={'w-6 h-6 rounded-full'} size={'icon-xs'} variant={'outline'}>
                                <UserIcon />
                            </Button>
                            <p>Nama</p>
                        </div>
                        <p>{item.name}</p>
                        <div className=' flex items-center gap-2'>
                            <Button className={'w-6 h-6 rounded-full'} size={'icon-xs'} variant={'outline'}>
                                <PhoneIcon />
                            </Button>
                            <p>No Telepon</p>
                        </div>
                        <p>{item.contact}</p>
                        <div className=' flex items-center gap-2'>
                            <Button className={'w-6 h-6 rounded-full'} size={'icon-xs'} variant={'outline'}>
                                <GraduationCapIcon />
                            </Button>
                            <p>Kelas</p>
                        </div>
                        <p className=' uppercase'>{item.className}</p>
                        <hr className='col-span-2 my-2' />
                        <Field className="col-span-2">
                            <FieldLabel>
                                Catatan
                            </FieldLabel>
                            <Textarea placeholder="" value={item.note} disabled className='disabled:opacity-100' />
                        </Field>
                        <hr className='col-span-2 my-2' />
                        <div className=' flex items-center gap-2'>
                            <Button className={'w-6 h-6 rounded-full'} size={'icon-xs'} variant={'outline'}>
                                <Calendar1Icon />
                            </Button>
                            <p>Tanggal</p>
                        </div>
                        <p>{formatDayAndmonth(item.updatedAt)}</p>
                        <div className=' flex items-center gap-2'>
                            <Button className={'w-6 h-6 rounded-full'} size={'icon-xs'} variant={'outline'}>
                                <BadgeInfoIcon />
                            </Button>
                            <p>Status</p>
                        </div>
                        <p className=' capitalize'>{item.status}</p>
                        <div className=' flex items-center gap-2'>
                            <Button className={'w-6 h-6 rounded-full'} size={'icon-xs'} variant={'outline'}>
                                <BoxesIcon />
                            </Button>
                            <p>Jumlah</p>
                        </div>
                        <p>{item.qty}
                            {item.itemId.type.toLowerCase() == "makanan" ? " Portion"
                                : item.itemId.type.toLowerCase() == "minuman" ? " Cup"
                                    : item.itemId.type.toLowerCase() == "snacks" ? " Pack" : " Pcs"}
                        </p>
                        {item.status == "pending" && (
                            <>
                                <Button className={' grow'} variant={'success'} size={'lg'}
                                    onClick={() => handleApprove(item._id)}
                                    disabled={load}>
                                    {!load && (
                                        <>
                                            <CheckCircleIcon />
                                            <p>Approve</p>
                                        </>
                                    )}
                                    {load && (
                                        <>
                                            <LoaderIcon />
                                            <p>Loading</p>
                                        </>
                                    )}
                                </Button>
                                <Button className={' grow'} variant={'destructive'} size={'lg'}
                                    onClick={() => handleReject(item._id)}
                                    disabled={load}>
                                    {!load && (
                                        <>
                                            <XCircleIcon />
                                            <p>Reject</p>
                                        </>
                                    )}
                                    {load && (
                                        <>
                                            <LoaderIcon />
                                            <p>Loading</p>
                                        </>
                                    )}
                                </Button>
                            </>
                        )}
                        {item.status !== "pending" && (
                            <Button className={' col-span-2'} variant={'outline'} size={'lg'}>
                                <p>This Order is already {item.status}</p>
                            </Button>
                        )}
                    </section>
                </section>

            )}
            <CustomAlert className={`fixed bottom-4 transition-all duration-500 ${success ? " right-4" : " -right-96"}`} variant={variantEnum.success} >
                <CheckCircleIcon />
                <AlertTitle className=' text-green-600'>
                    Update Successfull
                </AlertTitle>
                <AlertDescription>
                    Saving changes on {item?.itemId.name}
                </AlertDescription>
            </CustomAlert>
            <CustomAlert className={`fixed bottom-4 transition-all duration-500 ${deletedItem ? " right-4" : " -right-96"}`} variant={variantEnum.invalid} >
                <InfoIcon />
                <AlertTitle className=' text-red-600'>
                    Are You Sure
                </AlertTitle>
                <AlertDescription className=' flex flex-col'>
                    <div className="">
                        Deleting Order from {deletedItem?.name}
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
        </main>
    )
}

export default Page