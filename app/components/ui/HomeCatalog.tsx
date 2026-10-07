'use client'

import HomeFilter from './HomeFilter'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { getSomeItems, itemFilter, ItemInterface } from '@/app/lib/items'
import { itemsSelectInterface } from '@/app/lib/external'
import ItemCard from './ItemCard'
import ItemCardSkeleton from '../skeleton/ItemCardSkeleton'
import { getUserFavorites, UserFavoriteInterface } from '@/app/lib/favorite'

const HomeCatalog = () => {

    const [data, setData] = useState<ItemInterface[]>()
    const [dataFiltered, setDataFiltered] = useState<ItemInterface[]>()
    const [selectedItem, setSelectedItem] = useState<ItemInterface | null>()
    const [favData, setFavData] = useState<UserFavoriteInterface[]>()

    const [showItem, setShowItem] = useState<boolean>(false)
    const [show, setShow] = useState<boolean>(false)
    const [type, setType] = useState<string>("")
    const [className, setClassName] = useState<string>()

    const types: itemsSelectInterface[] = [
        {
            label: "Semua",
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
        }
    ]

    useEffect(() => {
        const getData = async () => {
            const data = await getSomeItems(64)
            setData(data)
            console.log(data)
            setDataFiltered(data)
            const res = await getUserFavorites()
            if (res) {
                setFavData(res.data)
            }
        }
        getData()
    }, [])

    const handleShow = () => {
        setShow(prev => !prev)
    }

    const handleFilter = (currentType: string, currentClass: string) => {
        if (data) {
            setDataFiltered(
                itemFilter(
                    data,
                    currentType ? currentType : "",
                    currentClass ? `XI-${currentClass}` : ""
                )
            );
        }
    }

    const handleTypeFilter = (newType: string) => {
        console.log(newType, data)

        setType(newType);

        handleFilter(newType, className ? className : "");
    }

    const handleClassFIlter = (newClassName: string) => {
        setClassName(newClassName);
        handleFilter(type ? type : "", newClassName);
    }

    const handlePrice = (min: number, max: number | boolean) => {
        if (data) {
            if (typeof (max) == 'number') {
                const items = data.filter(a => a.price >= min && a.price <= max)
                setDataFiltered(items)
            } else {
                const items = data.filter(a => a.price >= min)
                setDataFiltered(items)
            }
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
                <section className=' flex justify-start items-center gap-2 px-4'>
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
                    {!data && Array.from({ length: 12 }).map((a, index) => {
                        return (
                            <ItemCardSkeleton key={index} />
                        )
                    })}

                    {!favData && Array.from({ length: 12 }).map((a, index) => {
                        return (
                            <ItemCardSkeleton key={index} />
                        )
                    })}

                    {data && data.length < 1 && Array.from({ length: 12 }).map((a, index) => {
                        return (
                            <ItemCardSkeleton key={index} />
                        )
                    })}

                    {favData && dataFiltered && dataFiltered.length > 1 && dataFiltered !== undefined &&
                        dataFiltered.map((a, index) => {
                            return (
                                <ItemCard key={index} func={handleShowItem} data={a} favData={favData}/>
                            )
                        })}

                </div>
            </main>
            {data && (
                <HomeFilter func={handleShow} show={show} filterFunc={handleClassFIlter} priceFunc={handlePrice}
                    lowestPriceItem={[...data].sort((a, b) => a.price - b.price)[0]} />
            )}
            {/* <UpModal width={96} classAttribute={` fade-up rounded-2xl! 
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
            </UpModal> */}
        </>
    )
}

export default HomeCatalog