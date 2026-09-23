'use client'

import { getVendorDashboardData, VendorDashboardInterfaceData } from '../../lib/vendor'
import React, { useEffect, useState } from 'react'
import { checkUser, UserInterface } from '../../lib/user'
import { Card } from '@/components/ui/card'
import { SquarePlusIcon, UserIcon } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { ChartConfig } from '@/components/ui/chart'
import { ItemInterface } from '../../lib/items'
import { Button } from '@/components/ui/button'
import PriceTraffic from '../../components/layout/dashboard/PriceTraffic'
import ItemsData from '../../components/layout/dashboard/itemsData'
import ItemCatalog from '../../components/layout/dashboard/ItemCatalog'
import OrderCatalog from '@/app/components/layout/dashboard/OrderCatalog'

export interface ChartBarInterface {
  name: string
  items: number
  color?: string
}

const Page = () => {

  const [user, setUser] = useState<UserInterface>()
  const [data, setData] = useState<VendorDashboardInterfaceData>()

  const [highestPrice, setHighestPrice] = useState<ItemInterface>()
  const [lowestPrice, setLowestPrice] = useState<ItemInterface>()

  const [foodArray, setFoodArray] = useState<ItemInterface[]>([])
  const [drinkArray, setDrinkArray] = useState<ItemInterface[]>([])
  const [snackArray, setSnackArray] = useState<ItemInterface[]>([])
  const [otherArray, setOtherArray] = useState<ItemInterface[]>([])
  // const [selectedVendor, setselectedVendor] = useState<VendorInterface>()
  // const [selectedArray, setselectedArray] = useState<ChartBarInterface[]>()

  const [averagePrice, setAveragePrice] = useState<number>(0)

  useEffect(() => {
    const getUser = async () => {
      const data = await checkUser()
      setUser(data)
    }
    const getData = async () => {
      const data = await getVendorDashboardData()
      if (data) {
        const fetched = data
        console.log(data)
        // return
        setData(data)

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

        const sortedPriceArray = fetched.items.sort((a, b) => b.price - a.price)
        setHighestPrice(sortedPriceArray[0])
        setLowestPrice(sortedPriceArray[sortedPriceArray.length - 1])
        setAveragePrice(totalPrice / fetched.items.length)

      }
    }

    getUser()
    getData()

  }, [])

  const chartData: ChartBarInterface[] = [
    { name: "Makanan", items: foodArray.length },
    { name: "Minuman", items: drinkArray.length },
    { name: "Snack", items: snackArray.length },
    { name: "Lain - lain", items: otherArray.length }
  ]

  // const itemChartConfig = {
  //   items: {
  //     label: 'Item',
  //     color: 'var(--color-items)',
  //   }
  // } satisfies ChartConfig

  // if (user) {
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
        {lowestPrice && highestPrice && averagePrice && (
          <PriceTraffic lowestPrice={lowestPrice} highestPrice={highestPrice} averagePrice={averagePrice} vendorName={user?.name}/>
        )}
        {chartData && (
          <ItemsData chartData={chartData} />
        )}
        {data && data.items && (
          <ItemCatalog items={data.items} />
        )}
        {data && data.vendorOrders && (
          <OrderCatalog items={data.vendorOrders} />
        )}
        <Button className={'col-span-2 p-6'}>
          <SquarePlusIcon />
          <p>Add Item</p>
        </Button>
        <Button className={'col-span-2 p-6'} variant={'secondary'}>
          <UserIcon />
          <p>Manage Users</p>
        </Button>
      </section>
    </main>
  )
}
// }

export default Page