import React from 'react'
import Modal from '../ui/Modal'
import { Field, FieldContent, FieldDescription } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { CheckCircle2Icon, LoaderCircleIcon, XIcon } from 'lucide-react'
import { itemsSelectInterface } from '@/app/lib/external'
import { ItemInterface } from '@/app/lib/items'

interface ItemModalInterface {
    data: ItemInterface
    isShow: boolean
    load: boolean
    typeSelect: itemsSelectInterface[]
    funcClose: () => void
    funcName: (e: React.ChangeEvent<HTMLInputElement>) => void
    funcPrice: (e: React.ChangeEvent<HTMLInputElement>) => void
    funcType: (e: string) => void
    funcDescription: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
    funcEditItem: (e: string) => void
}

const ItemModal = ({ data, isShow, typeSelect, load, funcClose, funcName, funcPrice, funcType, funcDescription, funcEditItem }: ItemModalInterface) => {
    return (
        <Modal className={`${isShow ? " opacity-100 translate-y-0 z-10" : " opacity-0 translate-y-12 -z-50"}
          flex flex-col gap-4 min-w-[88dvw] w-fit bg-neutral-100/88`} >
            <section className=" flex flex-col">
                <div className=" grid gap-2 grid-cols-2 ">
                    <img src={data.photo} alt="" className=' rounded-lg shadow object-cover aspect-video w-full col-span-2' />
                    <Field className=' gap-1'>
                        <FieldDescription className=' text-xs'>
                            Item{"'"}s Name
                        </FieldDescription>
                        <FieldContent className='bg-neutral-100!'>
                            <Input defaultValue={data.name} onChange={(e) => funcName(e)} />
                        </FieldContent>
                    </Field>
                    {data.vendorId && (
                        <Field className=' gap-1'>
                            <FieldDescription className=' text-xs'>
                                Vendor Name
                            </FieldDescription>
                            <FieldContent className='bg-neutral-100!'>
                                <Input
                                    defaultValue={data.vendorId.name} disabled />
                            </FieldContent>
                        </Field>
                    )}
                    <Field className=' gap-1'>
                        <FieldDescription className=' text-xs'>
                            Item{"'"}s price
                        </FieldDescription>
                        <FieldContent className='bg-neutral-100!'>
                            <Input defaultValue={data.price} onChange={(e) => funcPrice(e)} />
                        </FieldContent>
                    </Field>
                    <Field className=' gap-1'>
                        <FieldContent className='bg-neutral-100!'>
                            <FieldDescription className=' text-xs'>
                                Item{"'"}s type ({data.type})
                            </FieldDescription>
                            {data && (
                                <Select items={typeSelect}
                                    onValueChange={(e: string | null) => funcType(e ? e : data.type)}>
                                    <SelectTrigger className={'w-full'}>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className={'w-full'}>
                                        {typeSelect.map((a, index) => {
                                            return (
                                                <SelectItem key={index} value={a.value}>
                                                    {a.label}
                                                </SelectItem>
                                            )
                                        })}
                                    </SelectContent>
                                </Select>
                            )}
                        </FieldContent>
                    </Field>
                    <Field className=' gap-1 bg-neutral-100 col-span-2'>
                        <FieldContent>
                            <textarea
                                onChange={(e) => funcDescription(e)}
                                defaultValue={data.description}
                            />
                        </FieldContent>
                        <FieldDescription className=' text-xs'>
                            Item{"'"}s description
                        </FieldDescription>
                    </Field>
                </div>
            </section>
            <section className=' flex gap-2 w-full'>
                {data && (
                    <Button className={' grow'} variant={'default'} size={'xl'} onClick={() => funcEditItem(data._id)} disabled={load}>
                        {load && (
                            <>
                                <LoaderCircleIcon className=' animate-spin' />
                                <p>Wait ...</p>
                            </>
                        )}
                        {!load && (
                            <>
                                <CheckCircle2Icon />
                                <p>Confirm</p>
                            </>
                        )}
                    </Button>
                )}
                <Button className={''} variant={'outline'} size={'xl'} onClick={() => funcClose()}>
                    <XIcon />
                    <p>Close</p>
                </Button>
            </section>
        </Modal>
    )
}

export default ItemModal