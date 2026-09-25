'use client'

import { VendorInterface } from '../lib/vendor'
import React, { useEffect, useState } from 'react'
import { getUser, UserInterface } from '../lib/user'
import { Card } from '@/components/ui/card'
import { SquarePenIcon, SquarePlusIcon, UserCogIcon, UserIcon } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { AdminDashboardData, getDashboardData } from '../lib/admin'
import { ChartConfig } from '@/components/ui/chart'
import { ItemInterface } from '../lib/items'
import { Button } from '@/components/ui/button'
import { itemsSelectInterface } from '../lib/external'
import PriceTraffic from '../components/layout/dashboard/PriceTraffic'
import VendorCatalog from '../components/layout/dashboard/VendorCatalog'
import ItemsData from '../components/layout/dashboard/itemsData'
import VendorChart from '../components/layout/dashboard/VendorChart'
import ItemCatalog from '../components/layout/dashboard/ItemCatalog'
import VendorStatistic from '../components/layout/dashboard/VendorStatistic'
import Modal from '../components/ui/Modal'
import AddForm from '../items/add/AddForm'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import OrderCatalog from '../components/layout/dashboard/OrderCatalog'
import PriceTrafficSkeleton from '../components/skeleton/PriceTrafficSkeleton'
import ItemCardSkeleton from '../components/skeleton/ItemCardSkeleton'
import ItemDataSkeleton from '../components/skeleton/ItemDataSkeleton'

export interface ChartBarInterface {
    name: string
    items: number
    color?: string
}

interface AdminDashboardInterface {
    user: UserInterface
}

const AdminDashboard = ({ user }: AdminDashboardInterface) => {

    const [data, setData] = useState<AdminDashboardData>()
    const [dataUser, setDatauser] = useState<UserInterface[]>()

    const [highestPrice, setHighestPrice] = useState<ItemInterface>()
    const [lowestPrice, setLowestPrice] = useState<ItemInterface>()

    const [foodArray, setFoodArray] = useState<ItemInterface[]>([])
    const [drinkArray, setDrinkArray] = useState<ItemInterface[]>([])
    const [snackArray, setSnackArray] = useState<ItemInterface[]>([])
    const [otherArray, setOtherArray] = useState<ItemInterface[]>([])

    const [dgmDataArray, setDgmDataArray] = useState<VendorInterface>()
    const [dpibDataArray, setDpibDataArray] = useState<VendorInterface>()
    const [rplDataArray, setRplDataArray] = useState<VendorInterface>()
    const [sijaDataArray, setSijaDataArray] = useState<VendorInterface>()
    const [titlDataArray, setTitlDataArray] = useState<VendorInterface>()
    const [tkjDataArray, setTkjDataArray] = useState<VendorInterface>()
    const [tkpDataArray, setTkpDataArray] = useState<VendorInterface>()
    const [tkrDataArray, setTkrDataArray] = useState<VendorInterface>()
    const [tpDataArray, setTpDataArray] = useState<VendorInterface>()
    const [selectedVendor, setselectedVendor] = useState<VendorInterface>()
    const [selectedArray, setselectedArray] = useState<ChartBarInterface[]>()

    const [averagePrice, setAveragePrice] = useState<number>(0)

    const [vendorItemData, setVendorItemData] = useState<ChartBarInterface[]>([])

    const [showManageUser, setShowManageUser] = useState<boolean>(false)
    const [showAddItem, setShowAddItem] = useState<boolean>(false)
    const [showUser, setShowUser] = useState<boolean>(false)

    const vendorSelectArray: itemsSelectInterface[] = [
        {
            label: 'Choose Vendor',
            value: null
        }
    ]

    useEffect(() => {
        const getData = async () => {
            const data = await getDashboardData()
            if (data) {
                const fetched = data.data
                setData(data.data)

                const foodArrayUpdate: ItemInterface[] = []
                const drinkArrayUpdate: ItemInterface[] = []
                const snackArrayUpdate: ItemInterface[] = []
                const otherArrayUpdate: ItemInterface[] = []
                let totalPrice = 0

                fetched.items.map((i) => {
                    totalPrice += i.price
                    if (i.type.toLowerCase() == "makanan") {
                        foodArrayUpdate.push(i)
                    } else if (i.type.toLowerCase() == "minuman") {
                        drinkArrayUpdate.push(i)
                    } else if (i.type.toLowerCase() == "snack") {
                        snackArrayUpdate.push(i)
                    } else {
                        otherArrayUpdate.push(i)
                    }
                })

                setFoodArray(foodArrayUpdate)
                setDrinkArray(drinkArrayUpdate)
                setSnackArray(snackArrayUpdate)
                setOtherArray(otherArrayUpdate)

                const sortedPriceArray = fetched.items.sort((a, b) => b.price - a.price)
                setHighestPrice(sortedPriceArray[0])
                setLowestPrice(sortedPriceArray[sortedPriceArray.length - 1])
                setAveragePrice(totalPrice / fetched.items.length)

                const objVendorArray: ChartBarInterface[] = []

                fetched.vendors.map((a) => {

                    const name = a.name.toLowerCase()

                    if (name == "xi-dgm") {
                        setDgmDataArray(a)
                    } else if (name == "xi-dpib") {
                        setDpibDataArray(a)
                    } else if (name == "xi-rpl") {
                        setRplDataArray(a)
                    } else if (name == "xi-sija") {
                        setSijaDataArray(a)
                    } else if (name == "xi-titl") {
                        setTitlDataArray(a)
                    } else if (name == "xi-tkj") {
                        setTkjDataArray(a)
                    } else if (name == "xi-tkr") {
                        setTkrDataArray(a)
                    } else if (name == "xi-tkp") {
                        setTkpDataArray(a)
                    } else {
                        setTpDataArray(a)
                    }
                    if (a.items) {
                        const objectVendor = {
                            name: a.name,
                            items: a.items.length
                        }
                        objVendorArray.push(objectVendor)
                    }
                })
                setVendorItemData(objVendorArray)

            }
        }

        const getUserData = async () => {
            const response = await getUser()
            const data = response
            setDatauser(data)
        }

        getData()
        getUserData()
    }, [])

    const chartData: ChartBarInterface[] = [
        { name: "Makanan", items: foodArray.length },
        { name: "Minuman", items: drinkArray.length },
        { name: "Snack", items: snackArray.length },
        { name: "Lain - lain", items: otherArray.length }
    ]

    const itemChartConfig = {
        items: {
            label: 'Item',
            color: 'var(--color-items)',
        }
    } satisfies ChartConfig

    // const typeData: itemsSelectInterface[] = [
    //     {
    //         label: 'choose type',
    //         value: null
    //     },
    //     {
    //         label: 'Makanan',
    //         value: 'makanan'
    //     },
    //     {
    //         label: 'Minuman',
    //         value: 'minuman'
    //     },
    //     {
    //         label: 'Snack',
    //         value: 'snack'
    //     },
    //     {
    //         label: 'Lain Lain',
    //         value: 'lain-lain'
    //     },
    // ]

    const vendorArray = [
        dgmDataArray, dpibDataArray, rplDataArray, sijaDataArray, titlDataArray, tkjDataArray, tkpDataArray, tkrDataArray, tpDataArray
    ]

    vendorArray.forEach((a) => {
        if (a) {
            const objectVendor: itemsSelectInterface = {
                label: a.name,
                value: a.name.toLowerCase()
            }
            vendorSelectArray.push(objectVendor)
        }
    })

    const handleVendor = (e: string) => {
        const vendor = vendorArray.filter((a) => {
            return a?.name.toLowerCase() == e
        })[0]

        setselectedVendor(vendor)

        if (vendor && vendor.items) {
            const makananArray: ItemInterface[] = vendor.items.filter(a => a.type.toLowerCase() == "makanan")
            const makananObject: ChartBarInterface = {
                name: 'Makanan',
                items: makananArray.length
            }
            const snackArray: ItemInterface[] = vendor.items.filter(a => a.type.toLowerCase() == "snack")
            const snackObject: ChartBarInterface = {
                name: 'Snack',
                items: snackArray.length
            }
            const minumanArray: ItemInterface[] = vendor.items.filter(a => a.type.toLowerCase() == "minuman")
            const minumanObject: ChartBarInterface = {
                name: 'Minuman',
                items: minumanArray.length
            }
            const otherArray: ItemInterface[] = vendor.items.filter(a => a.type.toLowerCase() == "lainnya")
            const otherObject: ChartBarInterface = {
                name: 'Lain-Lain',
                items: otherArray.length
            }
            setselectedArray([makananObject, snackObject, minumanObject, otherObject])
        }
    }

    const handleShowManageUser = () => {
        setShowManageUser(prev => !prev)
    }
    const handleShowAddItem = () => {
        setShowAddItem(prev => !prev)
    }

    if (user) {
        return (
            <main className=' p-4 pb-16'>
                <section className=' grid grid-cols-4 w-full gap-2'>
                    <Card className=' p-4 col-span-4 row-span-2 flex flex-row items-center gap-4 bg-primary text-primary-foreground'>
                        <Avatar size='lg'>
                            <AvatarFallback>
                                {user?.username[0].toUpperCase()}{user?.username[1].toUpperCase()}
                            </AvatarFallback>
                        </Avatar>
                        <div className="">
                            <p className=' text-lg'>Good Morning, {user?.name}</p>
                            <p>Welcome to Dashboard</p>
                        </div>
                    </Card>
                    {!lowestPrice && !highestPrice && !averagePrice && (
                        <PriceTrafficSkeleton />
                    )}
                    {lowestPrice && highestPrice && averagePrice && (
                        <PriceTraffic lowestPrice={lowestPrice} highestPrice={highestPrice} averagePrice={averagePrice} />
                    )}
                    {chartData[0].items < 1 && (
                        <ItemDataSkeleton />
                    )}
                    {chartData[0].items > 1 && (
                        <ItemsData chartData={chartData} />
                    )}
                    {vendorItemData && itemChartConfig && (
                        <VendorChart itemChartConfig={itemChartConfig} vendorItemData={vendorItemData} />
                    )}
                    {data && (
                        <ItemCatalog isAdmin />
                    )}
                    {data && (
                        <OrderCatalog isAdmin />
                    )}
                    {data && data.vendors && (
                        <VendorCatalog vendors={data.vendors} />
                    )}
                    {vendorSelectArray && itemChartConfig && (
                        <VendorStatistic func={handleVendor} itemChartConfig={itemChartConfig} selectedArray={selectedArray} vendorSelectArray={vendorSelectArray}
                            selectedvendor={selectedVendor} />
                    )}
                    <Button className={'col-span-2 p-6'} onClick={() => handleShowAddItem()}>
                        <SquarePlusIcon />
                        <p>Add Item</p>
                    </Button>
                    <Button className={'col-span-2 p-6'} variant={'secondary'} onClick={() => handleShowManageUser()}>
                        <UserIcon />
                        <p>Manage Users</p>
                    </Button>
                    <Modal className={`${showManageUser ? " opacity-100 translate-y-0 z-10" : " opacity-0 translate-y-12 -z-50"}`}>
                        <main className=''>
                            <Button className=" flex gap-2 p-2 rounded-lg" size={'xl'} variant={'default'}>
                                <UserCogIcon />
                                <p>Manage Users</p>
                            </Button>
                        </main>
                    </Modal>
                    <Modal
                        className={`${showAddItem ? " opacity-100 translate-y-0 z-10" : " opacity-0 translate-y-12 -z-50"}`}>
                        <AddForm user={user} />
                    </Modal>
                    {dataUser && (
                        <Modal className={`${showManageUser ? " opacity-100 translate-y-0 z-10" : " opacity-0 translate-y-12 -z-50"} p-4`}>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Edit</TableHead>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Username</TableHead>
                                        <TableHead>Role</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody className=' max-h-[24dvh]! overflow-y-scroll'>
                                    {dataUser.map((a, index) => {
                                        return (
                                            <TableRow key={index}>
                                                <TableCell>
                                                    <Button variant={'default'} size={'icon-xs'}>
                                                        <SquarePenIcon />
                                                    </Button>
                                                </TableCell>
                                                <TableCell>{a.name}</TableCell>
                                                <TableCell>{a.username}</TableCell>
                                                <TableCell>{a.role}</TableCell>
                                            </TableRow>
                                        )
                                    })}
                                </TableBody>
                            </Table>
                        </Modal>
                    )}
                </section>
            </main>
        )
    }
}

export default AdminDashboard