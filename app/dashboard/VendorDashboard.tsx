'use client'

import { getVendorDashboardData, searchVendor, VendorDashboardInterfaceData } from '../lib/vendor'
import React, { use, useEffect, useState } from 'react'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CookieIcon, EllipsisIcon, GlassWaterIcon, HeartIcon, ReceiptTextIcon, SaladIcon, SquarePlusIcon, UserIcon } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { FavoriteItemsInterface, getMostFavoritedItem, ItemInterface, VendorID } from '../lib/items'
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
import { getVendorOrder } from '../lib/order'
import { testChat } from '../controller/server/chat'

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

  const [favoriteArray, setFavoriteArray] = useState<FavoriteItemsInterface[]>()
  const [orderArray, setOrderArray] = useState<FavoriteItemsInterface[]>()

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
        if (data) {
          const res = await getMostFavoritedItem(data._id.toString())
          const resOrder = await getVendorOrder(data._id.toString())
          if (res) {
            const sorted = res.sort((a, b) => b.count - a.count)
            setFavoriteArray(sorted)
          }
          if (resOrder) {
            const sorted = resOrder.sort((a, b) => b.count - a.count)
            setOrderArray(sorted)
          }
        }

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
        {favoriteArray && favoriteArray.length >= 1 && (
          <Card className=' col-span-4'>
            <CardHeader>
              <CardTitle className=' flex justify-between items-center gap-2'>
                <p>
                  Most Favorite Item
                </p>
                <div className=" rounded-full bg-red-100 text-red-600 p-1">
                  <HeartIcon size={'12px'} />
                </div>
              </CardTitle>
              <CardDescription className=' flex justify-between'>
                <div className=" flex items-center gap-2">
                  <p>
                    {favoriteArray[0].name}
                  </p>
                  <div className=" rounded-full bg-green-100 text-green-600 p-1">
                    {favoriteArray[0].type.toLowerCase() == "makanan"
                      ? <SaladIcon size={'12px'} />
                      : favoriteArray[0].type.toLowerCase() == "minuman"
                        ? <GlassWaterIcon size={'12px'} />
                        : favoriteArray[0].type.toLowerCase() == "snack"
                          ? <CookieIcon size={'12px'} />
                          : <EllipsisIcon size={'12px'} />}
                  </div>
                </div>
                <p>
                  {favoriteArray[0].count} User
                </p>
              </CardDescription>
            </CardHeader>
          </Card>
        )}
        {orderArray && (

          <Card className=' col-span-4'>
            <CardHeader>
              <CardTitle className=' flex justify-between items-center gap-2'>
                <p>
                  Most Ordered Item
                </p>
                <div className=" rounded-full bg-neutral-100 text-neutral-600 p-1">
                  <ReceiptTextIcon size={'12px'} />
                </div>
              </CardTitle>
              {orderArray && orderArray.length >= 1 && (
                <CardDescription className=' flex justify-between'>
                  <div className=" flex items-center gap-2">
                    <p>
                      {orderArray[0].name}
                    </p>
                    <div className=" rounded-full bg-green-100 text-green-600 p-1">
                      {orderArray[0].type.toLowerCase() == "makanan"
                        ? <SaladIcon size={'12px'} />
                        : orderArray[0].type.toLowerCase() == "minuman"
                          ? <GlassWaterIcon size={'12px'} />          : orderArray[0].type.toLowerCase() == "snack"
                            ? <CookieIcon size={'12px'} />
                            : <EllipsisIcon size={'12px'} />}
                    </div>
                  </div>
                  <p>
                    {orderArray[0].count} Order
                  </p>
                </CardDescription>
              )}
            </CardHeader>
          </Card>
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
        <Button className={'col-span-4 p-6 '} onClick={() => testChat()}>
          <SquarePlusIcon />
          <p>Test Server Api</p>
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