'use client'

import { Button } from '@/components/ui/button'
import { Field, FieldContent } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { ArrowDownAZIcon, ArrowDownIcon, ArrowUpAzIcon, ArrowUpIcon, CalendarArrowDownIcon, CheckIcon, DollarSignIcon, SearchIcon, SlidersHorizontalIcon, WifiZeroIcon, XCircleIcon } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { getAllItems, ItemInterface } from '../lib/items'
import HomeFilter from '../components/ui/HomeFilter'
import ItemCard from '../components/ui/ItemCard'
import UpModal from '../components/layout/UpModal'
import ItemCardSkeleton from '../components/skeleton/ItemCardSkeleton'
import { getUserFavorites, UserFavoriteInterface } from '../lib/favorite'

const Page = () => {

  const [data, setdata] = useState<ItemInterface[]>([])
  const [filteredData, setFilteredData] = useState<ItemInterface[]>([])
  const [favData, setFavData] = useState<UserFavoriteInterface[]>()

  const [open, setopen] = useState<boolean>(false)
  const [isAlphabetUp, setAlphabetUp] = useState<boolean>(false)
  const [isPriceUp, setPriceUp] = useState<boolean>(false)
  const [isDateUp, setDateUp] = useState<boolean>(false)

  const [isAlphabetFilter, setAlphabetFilter] = useState<boolean>(false)
  const [isPriceFilter, setPriceFilter] = useState<boolean>(false)
  const [isDateFilter, setDateFilter] = useState<boolean>(false)

  const [selectedItem, setSelectedItem] = useState<ItemInterface>()
  const [showItem, setShowItem] = useState<boolean>(false)


  useEffect(() => {
    const getData = async () => {
      const response = await getAllItems()
      const data = response
      setdata(data)
      setFilteredData(data)
      const resFav = await getUserFavorites()
      if (resFav) {
        setFavData(resFav.data)
      }
    }
    getData()
  }, [])

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const items = data.filter(a => a.name.toLowerCase().includes(e.target.value.toLowerCase()))
    setFilteredData(items)
  }

  const handleShow = () => {
    setopen(prev => !prev)
  }

  const handleFilter = (e: string) => {
    const items = data.filter(a => a.vendorId.name.toLowerCase().includes(e.toLowerCase()))
    setFilteredData(items)
  }

  const handlePrice = (min: number, max: number | boolean) => {
    if (typeof (max) == 'number') {
      const items = data.filter(a => a.price >= min && a.price <= max)
      setFilteredData(items)
    } else {
      const items = data.filter(a => a.price >= min)
      setFilteredData(items)
    }
  }

  const handleAlphabetFilter = () => {
    if (isAlphabetUp) {
      const items = data.sort((a, b) => a.name.localeCompare(b.name))
      setAlphabetUp(false)
      setFilteredData(items)
    } else {
      const items = data.sort((a, b) => b.name.localeCompare(a.name))
      setAlphabetUp(true)
      setFilteredData(items)
    }
    setAlphabetFilter(true)
    setPriceFilter(false)
    setDateFilter(false)
  }
  const handlePriceFilter = () => {
    if (isPriceUp) {
      const items = data.sort((a, b) => a.price - b.price)
      setPriceUp(false)
      setFilteredData(items)
    } else {
      const items = data.sort((a, b) => b.price - a.price)
      setPriceUp(true)
      setFilteredData(items)
    }
    setAlphabetFilter(false)
    setPriceFilter(true)
    setDateFilter(false)
  }
  const handleDateFilter = () => {
    if (isDateUp) {
      const items = data.sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime()
        const dateB = new Date(b.createdAt).getTime()

        return dateA - dateB
      })
      setDateUp(false)
      setFilteredData(items)
    } else {
      const items = data.sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime()
        const dateB = new Date(b.createdAt).getTime()

        return dateB - dateA
      })
      setDateUp(true)
      setFilteredData(items)
    }
    setAlphabetFilter(false)
    setPriceFilter(false)
    setDateFilter(true)
  }

  const handleShowItem = (a: ItemInterface) => {
    setSelectedItem(a)
    setShowItem(true)
  }

  const handleClose = () => {
    setShowItem(false)
  }

  return (
    <main>
      <section className=' w-dvw h-fit p-4'>
        <div className=" flex gap-4 ">
          <Button variant={'outline'} onClick={() => handleShow()}>
            <SlidersHorizontalIcon />
          </Button>
          <Field>
            <FieldContent>
              <Input placeholder='Cari Item' onChange={(e) => handleSearch(e)} />
            </FieldContent>
          </Field>
        </div>
        <section className=' flex justify-between items-center my-2'>
          <p>Sort By</p>
          <div className="">
            <Button variant={isPriceFilter ? 'secondary' : 'ghost'} className={'gap-0'} onClick={() => handlePriceFilter()}>
              <DollarSignIcon />
              {isPriceUp && (
                <ArrowDownIcon size={8} />
              )}
              {!isPriceUp && (
                <ArrowUpIcon size={8} />
              )}
            </Button>
            <Button variant={isAlphabetFilter ? 'secondary' : 'ghost'} onClick={() => handleAlphabetFilter()}>
              {isAlphabetUp && (
                <ArrowDownAZIcon />
              )}
              {!isAlphabetUp && (
                <ArrowUpAzIcon />
              )}
            </Button>
            <Button variant={isDateFilter ? 'secondary' : 'ghost'} onClick={() => handleDateFilter()}>
              <CalendarArrowDownIcon />
            </Button>
          </div>
        </section>
        {!data && (
          <section className=" w-full flex justify-center items-center mt-24">
            <div className=" flex flex-col justify-center items-center">
              <SearchIcon size={'48px'} />
              <WifiZeroIcon size={'48px'} />
              <p className=' mt-8 text-sm'>Maaf, Tidak menemukan barang yang sesuai kriteria</p>
            </div>
          </section>
        )}
        <section className=' grid grid-cols-2 gap-2'>
          {filteredData.length < 1 && Array.from({ length: 12 }).map((a, index) => {
            return (
              <ItemCardSkeleton key={index} />
            )
          })}
          {!favData && filteredData && filteredData.map((a, index) => {
            return (
              <ItemCard key={index} data={a} func={handleShowItem}/>
            )
          })}
          {favData &&filteredData && filteredData.map((a, index) => {
            return (
              <ItemCard key={index} data={a} func={handleShowItem} favData={favData}/>
            )
          })}
        </section>
      </section>
      <HomeFilter func={handleShow} show={open} filterFunc={handleFilter} priceFunc={handlePrice}
        lowestPriceItem={[...data].sort((a, b) => a.price - b.price)[0]} />
      <UpModal width={96} classAttribute={` fade-up 
        ${showItem
          ? " bottom-2!"
          : " -bottom-80!"}`}>
        <main>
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
    </main>
  )
}

export default Page