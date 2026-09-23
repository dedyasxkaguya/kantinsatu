'use client'

import { Card, CardContent, CardFooter } from '@/components/ui/card'
import HomeFilter from './HomeFilter'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { getSomeItems, itemFilter, ItemInterface } from '@/app/lib/items'
import { formatCurrency } from '@/app/lib/currency'
import { diffForHuman } from '@/app/lib/time'
import { itemsSelectInterface } from '@/app/lib/external'
import UpModal from '../layout/UpModal'
import { CheckIcon, XCircleIcon } from 'lucide-react'
import ItemCard from './ItemCard'

const HomeCatalog = () => {

    const [show, setShow] = useState<boolean>(false)
    const [showItem, setShowItem] = useState<boolean>(false)
    const [data, setData] = useState<ItemInterface[]>([])
    const [dataFiltered, setDataFiltered] = useState<ItemInterface[]>([])
    const [type, setType] = useState<string>()
    const [className, setClassName] = useState<string>()
    const [selectedItem, setSelectedItem] = useState<ItemInterface | null>()

    const types: itemsSelectInterface[] = [
        {
            label: "All",
            value: ""
        },
        {
            label: "Makanan",
            value: "makanan"
        },
        {
            label: "Minuman",
            value: "minuman"
        },
        {
            label: "Snack",
            value: "snack"
        },
        {
            label: "Lain Lain",
            value: "lainnya"
        }
    ]

    useEffect(() => {
        const getData = async () => {
            const data = await getSomeItems(40)
            setData(data)
            setDataFiltered(data)
        }
        getData()
    }, [])

    const handleShow = () => {
        setShow(prev => !prev)
    }

    const handleFilter = (currentType: string, currentClass: string) => {
        setDataFiltered(
            itemFilter(
                data,
                currentType ? currentType : "",
                currentClass ? `XI-${currentClass}` : ""
            )
        );
    }

    const handleTypeFilter = (newType: string) => {
        setType(newType);

        handleFilter(newType, className ? className : "");
    }

    const handleClassFIlter = (newClassName: string) => {
        setClassName(newClassName);
        handleFilter(type ? type : "", newClassName);
    }

    const handlePrice = (min: number, max: number | boolean) => {
        if (typeof (max) == 'number') {
            const items = data.filter(a => a.price >= min && a.price <= max)
            setDataFiltered(items)
        } else {
            const items = data.filter(a => a.price >= min)
            setDataFiltered(items)
        }
    }

    const handleShowItem = (a: ItemInterface) => {
        setSelectedItem(a)
        setShowItem(true)
    }

    const handleClose = () => {
        setShowItem(false)
        setSelectedItem(null)
    }

    return (
        <>
            <main className='p-4'>
                {/* <p className=' mb-4'>Cari Jajanan !</p> */}
                <section className=' flex justify-start items-center gap-2 p-4'>
                    <Button className=" border border-neutral-400 p-2 shadow rounded" type='button' variant={'ghost'}
                        onClick={() => handleShow()}>
                        <i className="bi bi-sliders"></i>
                    </Button>
                    <div className="flex justify-start items-center gap-2 overflow-scroll p-2 max-w-[72dvw] scrollbar-none">
                        {types.map((a, index) => {
                            return (
                                <Button type="button"
                                    variant={a.value == type ? "default" : "outline"} key={index}
                                    className={`p-2 px-4 border rounded-full text-sm`}
                                    onClick={() => handleTypeFilter(a.value ? a.value : "")}>
                                    {a.label}
                                </Button>
                            )
                        })}
                    </div>
                </section>
                <div className="grid grid-cols-2 gap-4 p-4 max-w-dvw">
                    {/* {Array.from({length:5}).map((a,index)=>{
                        return(
                            <Card key={index} className=' overflow-hidden pt-0 rounded-2xl gap-0!'>
                                <section className=" rounded-t-2xl overflow-hidden relative">
                                    <img src={"https://images.unsplash.com/photo-1786125800918-a4ebc6c39ce4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3fHx8ZW58MHx8fHx8"} alt=""
                                        className=' aspect-video w-full object-cover bg-neutral-400 min-h-[16dvh]' />
                                    <div className=" absolute bg-neutral-800/48 text-neutral-100 p-1 px-3 rounded-full top-2 left-2 z-10 w-fit text-xs backdrop-blur-sm shadow backdrop-brightness-105">
                                    X-RPL
                                    </div>
                                </section>
                                <CardContent className=' p-2! m-0!'>
                                    <p className='text-lg m-0 whitespace-nowrap w-[80%] overflow-hidden text-ellipsis'>
                                        Matcha
                                    </p>
                                    <p className=' text-xs text-neutral-600'>
                                        <span>{formatCurrency(15000)}</span>
                                        <span className=' mx-1 text-[8px]'>- Minuman</span>
                                    </p>
                                </CardContent>
                                <CardFooter className=' mt-4 px-2 text-xs'>
                                    <span className=' text-neutral-400'>
                                        {diffForHuman(new Date())}
                                    </span>
                                </CardFooter>
                            </Card>
                        )
                    })} */}

                    {dataFiltered && dataFiltered.map((a, index) => {
                        return (
                            <ItemCard key={index} func={handleShowItem} data={a} />
                        )
                    })}
                </div>
            </main>
            <HomeFilter func={handleShow} show={show} filterFunc={handleClassFIlter} priceFunc={handlePrice}
                lowestPriceItem={[...data].sort((a, b) => a.price - b.price)[0]} />
            <UpModal width={96} classAttribute={` fade-up rounded-2xl! 
        ${showItem
                    ? " bottom-2! opacity-100"
                    : " -bottom-80! opacity-0"}`}>
                <main className=' flex flex-col gap-2'>
                    {selectedItem && (
                        <section className=' flex flex-col gap-2'>
                            <img src={selectedItem?.photo} alt="" className='w-full aspect-video rounded-xl object-cover' />
                            <div className=" p-2 flex gap-2 justify-between items-center">
                                <p className=' text-lg'>{selectedItem?.name}</p>
                                <p>{formatCurrency(selectedItem?.price)}</p>
                            </div>
                            <div className=" p-2">
                                <div className=" flex justify-between ">
                                    <p>Vendor Name</p>
                                    <p>{selectedItem.vendorId.name}</p>
                                </div>
                                <div className=" flex justify-between">
                                    <p>Item{"'"}s Type</p>
                                    <p>{selectedItem.type}</p>
                                </div>
                            </div>
                            <div className=" p-2">
                                <p className=' text-neutral-400 text-sm'>description</p>
                                <p>{selectedItem.description}</p>
                            </div>
                        </section>
                    )}
                    <section className=' flex gap-4 '>
                        <Button className={' grow'} variant={'default'} size={'xl'}>
                            <CheckIcon />
                            <p>Order</p>
                        </Button>
                        <Button variant={'outline'} size={'xl'} onClick={() => handleClose()}>
                            <XCircleIcon />
                            <p>Close</p>
                        </Button>
                    </section>
                </main>
            </UpModal>
        </>
    )
}

export default HomeCatalog