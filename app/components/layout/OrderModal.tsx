import React from 'react'
import Modal from '../ui/Modal'
import { Field, FieldContent, FieldDescription } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { CheckCircleIcon, LoaderIcon, Trash2Icon, TrashIcon, XCircleIcon, XIcon } from 'lucide-react'
import { OrderInterface } from '@/app/lib/order'
import { formatDayAndmonth } from '@/app/lib/time'
import { Textarea } from '@/components/ui/textarea'

interface OrderModalInterface {
    data: OrderInterface
    isShow: boolean
    load: boolean
    funcClose: () => void
    funcDelete: (data:OrderInterface) => void
    funcApproveItem: (e: string) => void
    funcrejectItem: (e: string) => void
}

const OrderModal = ({ data, isShow, load, funcDelete, funcClose, funcApproveItem, funcrejectItem }: OrderModalInterface) => {
    return (
        <Modal className={`${isShow ? " opacity-100 translate-y-0 z-10" : " opacity-0 translate-y-12 -z-50"}
          flex flex-col gap-4 min-w-[88dvw] w-fit bg-neutral-50/64`} >
            <section className=" flex flex-col">
                <div className=" grid gap-2 grid-cols-2 ">
                    <img src={data.itemId.photo} alt="" className=' rounded-xl shadow object-cover aspect-video w-full row-span-2 mb-2' />
                    <Field className=' gap-1'>
                        <FieldContent className=''>
                            <Input value={data.itemId.name} disabled />
                        </FieldContent>
                    </Field>
                    <Field className=' gap-1'>
                        <FieldDescription>
                            Item{"'"}s price
                        </FieldDescription>
                        <FieldContent className=''>
                            <Input value={data.itemId.price} disabled />
                        </FieldContent>
                    </Field>
                    <Field className=' gap-1'>
                        <FieldDescription>
                            Client{"'"}s name
                        </FieldDescription>
                        <FieldContent className=''>
                            <Input value={data.name} disabled />
                        </FieldContent>
                    </Field>
                    <Field className=' gap-1'>
                        <FieldDescription>
                            Client{"'"}s class
                        </FieldDescription>
                        <FieldContent className=''>
                            <Input value={data.className} disabled />
                        </FieldContent>
                    </Field>
                    <Field className=' gap-1'>
                        <FieldDescription>
                            Order{"'"}s date
                        </FieldDescription>
                        <FieldContent className=''>
                            <Input value={formatDayAndmonth(data.updatedAt)} disabled />
                        </FieldContent>
                    </Field>
                    <Field className=' gap-1'>
                        <FieldDescription>
                            Client{"'"}s contact
                        </FieldDescription>
                        <FieldContent className=''>
                            <Input value={data.contact} disabled />
                        </FieldContent>
                    </Field>
                    <Field className=' gap-1 bg-neutral-100 col-span-2'>
                        <FieldContent>
                            <FieldDescription>
                                Order{"'"}s note
                            </FieldDescription>
                            <Textarea value={data.note} disabled/>
                        </FieldContent>
                    </Field>
                </div>
            </section>
            <section className=' flex gap-2 w-full justify-between'>
                <Button className={' group'} variant={'destructive'} onClick={() => {
                    funcDelete(data)
                    funcClose()
                }}>
                    <Trash2Icon className='group-hover:fill-red-600' />
                </Button>
                {data.status == "pending" && (
                    <>
                        <Button className={' grow'} variant={'success'} size={'lg'}
                            onClick={() => funcApproveItem(data._id)}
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
                            onClick={() => funcrejectItem(data._id)}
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
                {data.status !== "pending" && (
                    <Button className={' grow'} variant={'outline'} size={'lg'}>
                        <p>This Order is already {data.status}</p>
                    </Button>
                )}
                <Button className={''} variant={'outline'} size={'lg'} onClick={() => funcClose()}>
                    <XIcon />
                </Button>
            </section>
        </Modal>
    )
}

export default OrderModal