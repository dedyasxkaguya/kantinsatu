import React, { useState } from 'react'
import UpModal from '../layout/UpModal'
import { Field, FieldDescription } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { bangunan, informatika, JurusanInterface, listrik, mesin } from '@/app/lib/vendor'
import { ItemInterface } from '@/app/lib/items'


interface FilterInterface {
    func: () => void
    show: boolean
    filterFunc: (a: string) => void
    priceFunc: (a: number, b: number | boolean) => void
    lowestPriceItem:ItemInterface

}

const HomeFilter = ({ func, show, filterFunc, priceFunc, lowestPriceItem }: FilterInterface) => {

    const [minPrice, setMinPrice] = useState<number>(0)
    const [maxPrice, setMaxPrice] = useState<number>()

    const allItems: JurusanInterface[] = [
        {
            label: "Pilih Penyedia",
            value: null
        },
        ...informatika,
        ...bangunan,
        ...mesin,
        ...listrik
    ]

    const handleMinPrice = (e: React.ChangeEvent<HTMLInputElement>) => {
        setMinPrice(Number(e.target.value))
        if (maxPrice) {
            priceFunc(Number(e.target.value), maxPrice)
        } else {
            priceFunc(Number(e.target.value), false)
        }
    }
    const handleMaxPrice = (e: React.ChangeEvent<HTMLInputElement>) => {
        setMaxPrice(Number(e.target.value))
        if(Number(e.target.value) >= lowestPriceItem.price){
            priceFunc(minPrice, false)
        }else{
            setMaxPrice(lowestPriceItem.price)
            priceFunc(minPrice, lowestPriceItem.price)
        }
    }

    return (
        <UpModal width={96} classAttribute={` fade-up 
        ${show
                ? " bottom-2!"
                : " -bottom-80!"}`}>
            <section className=' pb-8'>
                <div className=" flex justify-between items-start">
                    <Button className=' p-2 px-6 rounded-full bg-neutral-100 flex justify-center items-center text-center' variant={'ghost'} size={'lg'}>
                        <span>Filter</span>
                        <i className="bi bi-sliders mx-2 text-xs"></i>
                    </Button>
                    <Button type='button' className={'w-10 h-10 rounded-full flex justify-center items-center'} variant={'default'}
                        onClick={() => func()}>
                        <i className="bi bi-x text-xl leading-0"></i>
                    </Button>
                </div>
                <div className=" flex flex-col gap-4 mt-4">
                    <label htmlFor="">
                        <span>Harga</span>
                        <div className=" flex gap-4 mt-2">
                            <Field>
                                <Input type='number' id='' placeholder='Rp-...' className=' bg-neutral-100' onChange={(e) => handleMinPrice(e)} />
                                <FieldDescription>Minimum</FieldDescription>
                            </Field>
                            <Field>
                                <Input type='number' id='' placeholder='Rp-...' className=' bg-neutral-100' onChange={(e) => handleMaxPrice(e)} />
                                <FieldDescription>Maximum</FieldDescription>
                            </Field>
                        </div>
                    </label>
                    <label htmlFor="">
                        <span>Penyedia</span>
                        <Field className=' bg-neutral-100 rounded-lg'>
                            <Select items={allItems}
                                onValueChange={(e: string | null) => filterFunc(e ? e : "")}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent className={'bg-neutral-100'}>
                                    <SelectGroup>
                                        <SelectLabel>informatika</SelectLabel>
                                        {informatika.map((a, index) => {
                                            return (
                                                <SelectItem key={index} value={a.value}>
                                                    {a.label}
                                                </SelectItem>
                                            )
                                        })}
                                    </SelectGroup>
                                    <SelectGroup>
                                        <SelectLabel>Bangunan</SelectLabel>
                                        {bangunan.map((a, index) => {
                                            return (
                                                <SelectItem key={index} value={a.value}>
                                                    {a.label}
                                                </SelectItem>
                                            )
                                        })}
                                    </SelectGroup>
                                    <SelectGroup>
                                        <SelectLabel>Mesin</SelectLabel>
                                        {mesin.map((a, index) => {
                                            return (
                                                <SelectItem key={index} value={a.value}>
                                                    {a.label}
                                                </SelectItem>
                                            )
                                        })}
                                    </SelectGroup>
                                    <SelectGroup>
                                        <SelectLabel>Listrik</SelectLabel>
                                        {listrik.map((a, index) => {
                                            return (
                                                <SelectItem key={index} value={a.value}>
                                                    {a.label}
                                                </SelectItem>
                                            )
                                        })}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </Field>
                    </label>
                </div>
            </section>
        </UpModal>
    )
}

export default HomeFilter