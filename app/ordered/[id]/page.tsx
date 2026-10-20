'use client'

import CustomAlert from '@/app/components/ui/CustomAlert'
import { variantEnum } from '@/app/components/ui/UserLoginAlert'
import { formatCurrency } from '@/app/lib/currency'
import { handleButtonHref } from '@/app/lib/external'
import { VendorID } from '@/app/lib/items'
import { deleteOrder, findOrder, OrderInterface, updateOrderApprove, updateOrderReject } from '@/app/lib/order'
import { formatDayAndmonth } from '@/app/lib/time'
import { searchVendor, VendorInterface } from '@/app/lib/vendor'
import { AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Field, FieldLabel } from '@/components/ui/field'
import { Textarea } from '@/components/ui/textarea'
import { BadgeInfoIcon, BoxesIcon, Calendar1Icon, CheckCircleIcon, ChevronLeftCircleIcon, CookieIcon, EllipsisIcon, GlassWaterIcon, GraduationCapIcon, InfoIcon, LoaderIcon, PhoneIcon, SaladIcon, TrashIcon, UserIcon, XCircleIcon } from 'lucide-react'
import Link from 'next/link'
import { useParams, usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

const Page = () => {

    const [item, setItem] = useState<OrderInterface>()
    const [vendor, setVendor] = useState<VendorID>()

    const [apiHit, setHitCount] = useState<number>(0)
    const [load, setLoad] = useState<boolean>(false)
    const [success, setSuccess] = useState<boolean>(false)
    const [deletedItem, setDeletedItem] = useState<boolean>(false)

    const params = useParams()
    const path = usePathname()
    const { id } = params

    useEffect(() => {
        const getData = async () => {
            if (id) {
                const res = await findOrder(id.toString())
                if (res) {
                    const data = res.data
                    console.log(res)
                    if (data) {
                        setItem(data)
                        const reqVendor: VendorInterface = await data.itemId.vendorId as unknown as VendorInterface
                        const resVendor = await searchVendor(reqVendor._id)
                        setVendor(resVendor)
                    }
                }
            }
        }
        getData()
    }, [apiHit])

    const handleShowDelete = async () => {
        setDeletedItem(true)
    }

    const handleCloseDelete = () => {
        setDeletedItem(false)
    }

    const handleDelete = async () => {
        if (item) {
            const data = await deleteOrder(item._id)
            setDeletedItem(true)
            if (data) {
                window.location.href = '/orders'
                setTimeout(() => {
                    setHitCount((prev) => prev + 1)
                }, 500);
                setTimeout(() => {
                    setDeletedItem(false)
                }, 700);
            }
        }
    }

    return (
        <main className=" px-4 min-h-full">
            <div className=" flex justify-between items-center p-2">
                <Link className={' p-0! m-0! w-fit flex gap-2'} href={'/orders'}>
                    <ChevronLeftCircleIcon className=" m-0" size={'20px'} />
                    <span>Detail Pemesanan</span>
                </Link>
                {item && (
                    <Button variant={'outline'} size={'lg'}
                        onClick={() => handleButtonHref(`/item/${item.itemId._id}`, path)}>
                        Item{"'"}s page
                    </Button>
                )}
            </div>
            {!item && (
                <section className="p-2 flex flex-col gap-2 bg-transparent shadow-none! border-0! mb-16 animate-pulse">
                    <div className=" flex p-2 rounded-xl bg-neutral-50 border border-neutral-200">
                        <img src="https://placehold.co/600?text=..." alt="" className=" aspect-square object-cover rounded-lg max-h-20" />
                        <div className=" grid px-2 w-full">
                            <div className=" flex gap-2 col-span-2 max-w-[48dvw] text-neutral-200 bg-neutral-200 rounded h-fit">
                                <p className=' p-0 m-0 truncate text-ellipsis'>kimpul</p>
                            </div>
                            <p className=' p-0 m-0 col-span-2 text-neutral-200 bg-neutral-200 rounded h-fit'>Total</p>
                            <p className=' p-0 m-0 text-neutral-200 bg-neutral-200 rounded h-fit'>Dari</p>
                        </div>
                    </div>
                    <section className=" grid grid-cols-2 gap-2 p-2 rounded-xl bg-neutral-50 border border-neutral-200">
                        <div className=" col-span-2 text-neutral-200 bg-neutral-200 rounded h-fit">
                            <p>Info Pemesan</p>
                        </div>
                        <div className=' flex items-center gap-2 text-neutral-200 bg-neutral-200 rounded h-fit'>
                            <p>Nama</p>
                        </div>
                        <p></p>
                        <div className=' flex items-center gap-2 text-neutral-200 bg-neutral-200 rounded h-fit'>
                            <p>No Telepon</p>
                        </div>
                        <p className=' text-neutral-200 bg-neutral-200 rounded h-fit'>6281211005944</p>
                        <div className=' flex items-center gap-2 text-neutral-200 bg-neutral-200 rounded h-fit'>
                            <p>Kelas</p>
                        </div>
                        <p className=' uppercase text-neutral-200 bg-neutral-200 rounded h-fit'>XI-RPL-2</p>
                        <hr className='col-span-2 my-2' />
                        <Field className="col-span-2 text-neutral-200 bg-neutral-200 rounded h-fit">
                            <FieldLabel>
                                Catatan
                            </FieldLabel>
                            <Textarea placeholder="" value={"Kimpul"} disabled className='disabled:opacity-100' />
                        </Field>
                        <hr className='col-span-2 my-2' />
                        <div className=' flex items-center gap-2 text-neutral-200 bg-neutral-200 rounded h-fit'>
                            <p>Tanggal</p>
                        </div>
                        <p className=' text-neutral-200 bg-neutral-200 rounded h-fit'>{formatDayAndmonth(new Date())}</p>
                        <div className=' flex items-center gap-2 text-neutral-200 bg-neutral-200 rounded h-fit'>
                            <p>Status</p>
                        </div>
                        <p className=' capitalize text-neutral-200 bg-neutral-200 rounded h-fit'>pending</p>
                        <div className=' flex items-center gap-2 text-neutral-200 bg-neutral-200 rounded h-fit'>
                            <p>Jumlah</p>
                        </div>
                        <p className=' text-neutral-200 bg-neutral-200 rounded h-fit'>5 Pcs</p>
                        <hr className='my-2 col-span-2' />
                        <Button className={' grow text-neutral-200 bg-neutral-200 rounded h-fit'} variant={'success'} size={'lg'}
                            disabled={load}>
                            {!load && (
                                <>
                                    <PhoneIcon />
                                    <p>Chat Seller</p>
                                </>
                            )}
                            {load && (
                                <>
                                    <LoaderIcon />
                                    <p>Loading</p>
                                </>
                            )}
                        </Button>
                        <Button className={' grow text-neutral-200 bg-neutral-200 rounded h-fit'}
                            variant={'destructive'} size={'lg'}
                            onClick={() => handleShowDelete()}
                            disabled={load}>
                            {!load && (
                                <>
                                    <TrashIcon />
                                    <p>Delete Order</p>
                                </>
                            )}
                            {load && (
                                <>
                                    <LoaderIcon />
                                    <p>Loading</p>
                                </>
                            )}
                        </Button>
                    </section>
                </section>

            )}
            {item && (
                <section className="p-2 flex flex-col gap-2 bg-transparent shadow-none! border-0! mb-16">
                    <div className=" flex p-2 rounded-xl bg-neutral-50 border border-neutral-200">
                        <img src={item.itemId.photo} alt="" className=" aspect-square object-cover rounded-lg max-h-20" />
                        <div className=" grid grid-cols-3 px-2 w-full">
                            <div className=" flex gap-2 col-span-2 max-w-[48dvw]">
                                <p className=' p-0 m-0 truncate text-ellipsis'>{item.itemId.name}</p>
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
                            <p className=' text-end'>x{item.qty}</p>
                            <p className=' p-0 m-0 col-span-2'>Total</p>
                            <p className=' p-0 m-0 text-sm text-end'>{formatCurrency(item.itemId.price * item.qty)}</p>
                            <p className=' p-0 m-0'>Dari</p>
                            <p className=' p-0 m-0 text-sm text-end col-span-2'>{vendor?.name}</p>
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
                        <hr className='my-2 col-span-2' />
                        <Button className={' grow'} variant={'success'} size={'lg'}
                            disabled={load}>
                            {!load && (
                                <>
                                    <PhoneIcon />
                                    <p>Chat Seller</p>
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
                            onClick={() => handleShowDelete()}
                            disabled={load}>
                            {!load && (
                                <>
                                    <TrashIcon />
                                    <p>Delete Order</p>
                                </>
                            )}
                            {load && (
                                <>
                                    <LoaderIcon />
                                    <p>Loading</p>
                                </>
                            )}
                        </Button>
                    </section>
                </section>

            )}
            <CustomAlert className={`fixed bottom-4 transition-all duration-500 ${success ? " right-4" : " -right-96"}`} variant={variantEnum.success}>
                <CheckCircleIcon />
                <AlertTitle className=' text-green-600'>
                    Update Successfull
                </AlertTitle>
                <AlertDescription>
                    Saving changes on {item?.itemId.name}
                </AlertDescription>
            </CustomAlert>
            <CustomAlert className={`fixed bottom-4 transition-all duration-500 ${deletedItem ? " right-4" : " -right-96"}`} variant={variantEnum.invalid}>
                <InfoIcon />
                <AlertTitle className=' text-red-600'>
                    Are You Sure
                </AlertTitle>
                <AlertDescription className=' flex flex-col'>
                    <div className="">
                        Deleting your order
                    </div>
                    {item && (
                        <div className=" flex gap-2 w-full">
                            <Button className={'grow'} size={'lg'} variant={'destructive'}
                                onClick={() => handleDelete()}>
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