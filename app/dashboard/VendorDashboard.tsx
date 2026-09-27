'use client'

import { getVendorDashboardData, searchVendor, VendorDashboardInterfaceData } from '../lib/vendor'
import React, { use, useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { SquarePlusIcon, UserIcon } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { ItemInterface, VendorID } from '../lib/items'
import { Button } from '@/components/ui/button'
import PriceTraffic from '../components/layout/dashboard/PriceTraffic'
import ItemsData from '../components/layout/dashboard/itemsData'
import ItemCatalog from '../components/layout/dashboard/ItemCatalog'
import OrderCatalog from '@/app/components/layout/dashboard/OrderCatalog'
import { UserInterface } from '../lib/user'
import Modal from '../components/ui/Modal'
import AddForm from '../items/add/AddForm'
import OrderCatalogSkeleton from '../components/skeleton/OrderCatalogSkeleton'
import ItemCatalogSkeleton from '../components/skeleton/ItemCatalogSkeleton'
import PriceTrafficSkeleton from '../components/skeleton/PriceTrafficSkeleton'
import ItemDataSkeleton from '../components/skeleton/ItemDataSkeleton'

export interface ChartBarInterface {
  name: string
  items: number
  color?: string
}

interface VendorDashboardInterface {
  user: UserInterface
}

const VendorDashboard = ({ user }: VendorDashboardInterface) => {

  const [data, setData] = useState<VendorDashboardInterfaceData | null>()
  const [vendor, setVendor] = useState<VendorID>()

  const [highestPrice, setHighestPrice] = useState<ItemInterface>()
  const [lowestPrice, setLowestPrice] = useState<ItemInterface>()

  const [foodArray, setFoodArray] = useState<ItemInterface[]>([])
  const [drinkArray, setDrinkArray] = useState<ItemInterface[]>([])
  const [snackArray, setSnackArray] = useState<ItemInterface[]>([])
  const [otherArray, setOtherArray] = useState<ItemInterface[]>([])

  const [showAddItem, setShowAddItem] = useState<boolean>(false)

  const [averagePrice, setAveragePrice] = useState<number>(0)

  const [hitAPIcount, setAPIcount] = useState<number>(0)

  useEffect(() => {
    console.log("Harusnya berjalan lagi")

    const getData = async () => {
      const data = await getVendorDashboardData()
      if (data) {
        setData(data)

        const foodArrayUpdate: ItemInterface[] = []
        const drinkArrayUpdate: ItemInterface[] = []
        const snackArrayUpdate: ItemInterface[] = []
        const otherArrayUpdate: ItemInterface[] = []
        let totalPrice = 0

        data.items.map((i) => {
          totalPrice += i.price
          if (i.type.toLowerCase() == "makanan") {
            foodArrayUpdate.push(i)
          } else if (i.type.toLowerCase() == "minuman") {
          } else if (i.type.toLowerCase() == "snack") {
            snackArrayUpdate.push(i)
            drinkArrayUpdate.push(i)
          } else {
            otherArrayUpdate.push(i)
          }
        })

        setFoodArray(foodArrayUpdate)
        setDrinkArray(drinkArrayUpdate)
        setSnackArray(snackArrayUpdate)
        setOtherArray(otherArrayUpdate)

        const sortedPriceArray = data.items.sort((a, b) => b.price - a.price)
        setHighestPrice(sortedPriceArray[0])
        setLowestPrice(sortedPriceArray[sortedPriceArray.length - 1])
        setAveragePrice(totalPrice / data.items.length)

      }
    }

    const getVendor = async () => {
      if (user) {
        const response = await searchVendor(user._id ? user._id : '')
        const data = response
        setVendor(data)
      }
    }

    getData()
    getVendor()

  }, [hitAPIcount])

  const chartData: ChartBarInterface[] = [
    { name: "Makanan", items: foodArray.length },
    { name: "Minuman", items: drinkArray.length },
    { name: "Snack", items: snackArray.length },
    { name: "Lain - lain", items: otherArray.length }
  ]

  const handleShowAddItem = () => {
    setShowAddItem(prev => !prev)
  }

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
            <p>Welcome to Vendor Dashboard</p>
          </div>
        </Card>
        {!lowestPrice && !highestPrice && !averagePrice && (
          <PriceTrafficSkeleton />
        )}
        {lowestPrice && highestPrice && averagePrice && (
          <PriceTraffic lowestPrice={lowestPrice} highestPrice={highestPrice} averagePrice={averagePrice} vendorName={user?.name} />
        )}
        {chartData[0].items < 1 && (
          <ItemDataSkeleton />
        )}
        {chartData[0].items > 1 && (
          <ItemsData chartData={chartData} />
        )}
        {!data && (
          <ItemCatalogSkeleton />
        )}
        {data && (
          <ItemCatalog />
        )}
        {!data && (
          <OrderCatalogSkeleton />
        )}
        {data && (
          <OrderCatalog />
        )}
        <Button className={'col-span-4 p-6 '} onClick={() => handleShowAddItem()}>
          <SquarePlusIcon />
          <p>Add Item</p>
        </Button>
        {vendor && (
          <Modal className={`${showAddItem ? " opacity-100 translate-y-0 z-10" : " opacity-0 translate-y-12 -z-50"}`}>
            <AddForm user={user} vendorIdentity={vendor} isInline closeFunc={handleShowAddItem} />
          </Modal>
        )}

      </section>
    </main>
  )
}

export default VendorDashboard