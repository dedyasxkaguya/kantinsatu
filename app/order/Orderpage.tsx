import React, { useState } from 'react'
import { ItemInterface } from '../lib/items'
import { ChevronLeftCircleIcon, LoaderIcon } from 'lucide-react'
import { formatCurrency } from '../lib/currency'
import { Field, FieldContent, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { classSelectItem } from '../lib/className'
import { ButtonGroup } from '@/components/ui/button-group'
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from '@/components/ui/combobox'

interface OrderPageInterface {
    item: ItemInterface
    className?: string
    qty: number
    noteValue: string
    funcClose: () => void
    funcName: (e: React.ChangeEvent<HTMLInputElement>) => void
    funcClassName: (e: string) => void
    funcContact: (e: React.ChangeEvent<HTMLInputElement>) => void
    funcSubmit: () => void
}

const Orderpage = ({ item, className, qty, noteValue, funcClose, funcName, funcClassName, funcContact, funcSubmit }: OrderPageInterface) => {

    const [load, setLoad] = useState<boolean>(false)

    return (
        <main className={cn(' p-2', className)}>
            {item && (
                <section className=" flex flex-col gap-2 bg-transparent shadow-none! border-0! mb-16">
                    <div className=" flex justify-between items-center">
                        <Button className={' p-0! m-0! w-fit'} onClick={() => funcClose()} variant={'ghost'}>
                            <ChevronLeftCircleIcon className=" m-0" />
                            <p>Back</p>
                        </Button>
                        <p>Detail Pemesanan</p>
                    </div>
                    <div className=" p-2 rounded-xl bg-neutral-50 border border-neutral-200">
                        <section className=' mt-4 grid grid-cols-3 w-full gap-4 '>
                            <Field className=' col-span-2'>
                                <FieldLabel>Nama</FieldLabel>
                                <FieldContent>
                                    <Input onChange={(e) => funcName(e)} />
                                </FieldContent>
                            </Field>
                            <Field className=''>
                                <FieldLabel>Kelas</FieldLabel>
                                <FieldContent>
                                    <Combobox
                                        items={classSelectItem}
                                        onValueChange={(val: string | null) => funcClassName(val ? val : 'X-RPL')}
                                    >
                                        <ComboboxInput placeholder="Pilih kelas..." className="w-full uppercase"/>
                                        <ComboboxContent className="w-fit">
                                            <ComboboxEmpty>Kelas tidak ditemukan.</ComboboxEmpty>
                                            <ComboboxList>
                                                {(item) => (
                                                    <ComboboxItem key={item.value} value={item.value}
                                                        className={'uppercase'}>
                                                        {item.label}
                                                    </ComboboxItem>
                                                )}
                                            </ComboboxList>
                                        </ComboboxContent>
                                    </Combobox>
                                </FieldContent>
                            </Field>
                            <Field className=' col-span-3'>
                                <FieldLabel>No Telepon</FieldLabel>
                                <FieldContent>
                                    <ButtonGroup className=' w-full'>
                                        <Button disabled variant={'outline'}>
                                            +62
                                        </Button>
                                        <Input className=' w-full' onChange={(e) => funcContact(e)} />
                                    </ButtonGroup>
                                </FieldContent>
                            </Field>
                        </section>
                        <section className=' grid grid-cols-4 gap-2 align-middle mt-4'>
                            <div className=" flex justify-center items-center ps-2">
                                <img src={item.photo} alt="" className=" aspect-video object-cover rounded-lg" />
                            </div>
                            <div className=" flex flex-col justify-center col-span-2 p-2">
                                <p>{item.name}</p>
                                <p className=' text-sm font-light text-neutral-600'>{formatCurrency(item.price)}</p>
                            </div>
                            <div className=" flex justify-end items-center pe-2">
                                <p>x{qty}</p>
                            </div>
                            <hr className=' col-span-4 text-neutral-400 my-2' />
                            <div className=" col-span-4 flex justify-between p-2">
                                <p className=' font-semibold'>Total</p>
                                <p className=''>{formatCurrency(item.price * qty)}</p>
                            </div>
                            <Field className=' col-span-4 my-2'>
                                <FieldLabel className=' font-light text-neutral-600'>Catatan</FieldLabel>
                                <FieldContent>
                                    <Textarea placeholder='' disabled value={noteValue} />
                                </FieldContent>
                            </Field>
                            <Button className={' mt-4 col-span-4'} variant={'default'} size={'xl'} onClick={() => funcSubmit()}
                                disabled={load}>
                                {!load && (
                                    <p>Confirm Order</p>
                                )}
                                {load && (
                                    <>
                                        <LoaderIcon />
                                        <p>Loading</p>
                                    </>
                                )}
                            </Button>
                        </section>
                    </div>
                </section>
            )}
        </main>
    )
}

export default Orderpage