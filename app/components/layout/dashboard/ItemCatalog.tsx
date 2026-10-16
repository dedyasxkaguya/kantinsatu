import { formatCurrency } from '@/app/lib/currency'
import { ItemInterface, updateItem } from '@/app/lib/items'
import { diffForHuman } from '@/app/lib/time'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { ArrowDownAZIcon, ArrowDownIcon, ArrowUpAzIcon, ArrowUpIcon, CalendarArrowDownIcon, CheckCircleIcon, CookieIcon, DollarSignIcon, EllipsisIcon, GlassWaterIcon, SaladIcon, SquarePenIcon } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import CustomAlert, { variantEnum } from '../../ui/CustomAlert'
import { AlertDescription, AlertTitle } from '@/components/ui/alert'
import { handleButtonHref, itemsSelectInterface } from '@/app/lib/external'
import ItemModal from '../ItemModal'
import { getVendorDashboardData } from '@/app/lib/vendor'
import { getDashboardData } from '@/app/lib/admin'
import ItemCardSkeleton from '../../skeleton/ItemCardSkeleton'
import OrVeNiSkeleton from '../../skeleton/OrVeNiSkeleton'
import { usePathname } from 'next/navigation'

interface itemCataloginterface {
  isAdmin?: boolean
}

const ItemCatalog = ({ isAdmin }: itemCataloginterface) => {

  const [items, setItems] = useState<ItemInterface[]>()
  const [hitAPIcount, setAPIcount] = useState<number>(0)
  const [filteredData, setData] = useState<ItemInterface[]>(items || [])

  const path = usePathname()

  useEffect(() => {
    const getData = async () => {
      if (!isAdmin) {
        const data = await getVendorDashboardData()
        if (data) {
          setItems(data.items)
          setData(data.items)
        }
      } else if (isAdmin) {
        const res = await getDashboardData()
        if (res) {
          const data = res.data
          if (data) {
            setItems(data.items)
            setData(data.items)
          }
        }
      }
    }
    getData()
  }, [hitAPIcount])


  const [isAlphabetUp, setAlphabetUp] = useState<boolean>(false)
  const [isPriceUp, setPriceUp] = useState<boolean>(false)
  const [isDateUp, setDateUp] = useState<boolean>(false)

  const [isAlphabetFilter, setAlphabetFilter] = useState<boolean>(false)
  const [isPriceFilter, setPriceFilter] = useState<boolean>(false)
  const [isDateFilter, setDateFilter] = useState<boolean>(false)
  const [isShow, setShow] = useState<boolean>(false)

  const [selectedItem, setSelectedItem] = useState<ItemInterface | null>()

  const [nameValue, setNameValue] = useState<string>()
  const [priceValue, setPriceValue] = useState<number>()
  const [typeValue, setTypeValue] = useState<string>()
  const [descriptionValue, setDescriptionValue] = useState<string>()

  const [load, setLoad] = useState<boolean>(false)
  const [success, setSuccess] = useState<boolean>(false)

  const funcAPI = () => {
    setAPIcount((hitAPIcount) => hitAPIcount + 1)
  }

  const handleNameFilter = (e: React.ChangeEvent<HTMLInputElement>) => {
    const itemsSorted = items?.filter(a => {
      return a.name.toLowerCase().includes(e.target.value.toLowerCase()) || a.vendorId.name.toLowerCase().includes(e.target.value.toLowerCase())
    })

    setTimeout(() => {
      if (itemsSorted) {
        setData(itemsSorted)
      }
    }, 50);
  }

  const handleAlphabetFilter = () => {
    if (isAlphabetUp) {
      const itemsSorted = items?.sort((a, b) => a.name.localeCompare(b.name))
      setAlphabetUp(false)
      if (itemsSorted) {
        setData(itemsSorted)
      }
    } else {
      const itemsSorted = items?.sort((a, b) => b.name.localeCompare(a.name))
      setAlphabetUp(true)
      if (itemsSorted) {
        setData(itemsSorted)
      }
    }
    setAlphabetFilter(true)
    setPriceFilter(false)
    setDateFilter(false)
  }
  const handlePriceFilter = () => {
    if (isPriceUp) {
      const itemsSorted = items?.sort((a, b) => a.price - b.price)
      setPriceUp(false)
      if (itemsSorted) {
        setData(itemsSorted)
      }
    } else {
      const itemsSorted = items?.sort((a, b) => b.price - a.price)
      setPriceUp(true)
      if (itemsSorted) {
        setData(itemsSorted)
      }
    }
    setAlphabetFilter(false)
    setPriceFilter(true)
    setDateFilter(false)
  }
  const handleDateFilter = () => {
    if (isDateUp) {
      const itemsSorted = items?.sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime()
        const dateB = new Date(b.createdAt).getTime()

        return dateA - dateB
      })
      setDateUp(false)
      if (itemsSorted) {
        setData(itemsSorted)
      }
    } else {
      const itemsSorted = items?.sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime()
        const dateB = new Date(b.createdAt).getTime()

        return dateB - dateA
      })
      setDateUp(true)
      if (itemsSorted) {
        setData(itemsSorted)
      }
    }
    setAlphabetFilter(false)
    setPriceFilter(false)
    setDateFilter(true)
  }

  const show = (data: ItemInterface) => {
    setSelectedItem(data)
    setNameValue(data.name)
    setPriceValue(data.price)
    setTypeValue(data.type)
    setDescriptionValue(data.description)
    setShow(true)
  }

  const close = () => {
    setShow(false)
    setSelectedItem(null)
  }

  const handleNameValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNameValue(e.target.value)
  }
  const handleTypeValue = (e: string) => {
    setTypeValue(e)
  }
  const handlePriceValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPriceValue(Number(e.target.value))
  }
  const handleDescriptionValue = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDescriptionValue(e.target.value)
  }

  const handleEditItem = async (id: string) => {
    setLoad(true)
    if (nameValue && priceValue && descriptionValue && typeValue) {
      const res = await updateItem(
        id, nameValue, priceValue, descriptionValue, typeValue
      )
      if (res && res.status) {
        setSuccess(true)
        setTimeout(() => {
          setLoad(false)
          close()
          setSuccess(false)
        }, 700);
        setTimeout(() => {
          funcAPI()
        }, 1000);
      } else {
        setTimeout(() => {
          setLoad(false)
        }, 256);
      }
    } else {
      console.error("Something Wrong")
      setTimeout(() => {
        setLoad(false)
      }, 256);
    }
  }

  const typeSelect: itemsSelectInterface[] = [
    {
      label: 'Choose Type',
      value: null
    },
    {
      label: 'Makanan',
      value: 'Makanan'
    },
    {
      label: 'Minuman',
      value: 'Minuman'
    },
    {
      label: 'Snack',
      value: 'Snack'
    },
    {
      label: 'Lainnya',
      value: 'Lainnya'
    }
  ]

  return (
    <Card className=' col-span-4'>
      <CardHeader>
        <CardTitle>
          Item{"'"}s Catalog - <span className=' text-neutral-400 font-light'>{items?.length} Item</span>
        </CardTitle>
        <CardDescription className=' flex flex-col-reverse gap-2'>
          <section className=' flex justify-between items-center'>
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
          <Field>
            <Input placeholder='Search Item' onChange={(e) => handleNameFilter(e)} />
          </Field>
        </CardDescription>
      </CardHeader>
      <CardContent className=' max-h-[24dvh] overflow-y-scroll'>
        <section className=' flex flex-col gap-4'>
          {filteredData.length < 1 && Array.from({ length: 6 }).map((a, index) => {
            return (
              <OrVeNiSkeleton key={index} />
            )
          })}
          {filteredData && filteredData.map((a, index) => {
            return (
              <div className=" flex justify-between" key={index}>
                <div className=" flex gap-2 items-center w-fit justify-start max-w-[60%]">
                  <Button variant={'secondary'} size={'sm'} onClick={() => show(a)}>
                    <SquarePenIcon />
                  </Button>
                  <div className=" w-[72%]" onClick={() => handleButtonHref(`/item/${a._id}`, path)}>
                    <p className=' w-full text-ellipsis text-left truncate'>{a.name}</p>
                    <p className=' text-[8px] text-neutral-400'>{diffForHuman(a.updatedAt)}</p>
                  </div>
                  <div className=" rounded-full bg-green-100 text-green-600 p-1"
                    onClick={() => handleButtonHref(`/item/${a._id}`, path)}>
                    {a.type.toLowerCase() == "makanan"
                      ? <SaladIcon size={'12px'} />
                      : a.type.toLowerCase() == "minuman"
                        ? <GlassWaterIcon size={'12px'} />
                        : a.type.toLowerCase() == "snack"
                          ? <CookieIcon size={'12px'} />
                          : <EllipsisIcon size={'12px'} />}
                  </div>
                </div>
                <p onClick={()=>handleButtonHref(`/item/${a._id}`, path)}>{formatCurrency(a.price)}</p>
              </div>
            )
          })}
        </section>
        {selectedItem && (
          <ItemModal data={selectedItem} load={load} isShow={isShow} typeSelect={typeSelect} funcClose={close}
            funcType={handleTypeValue} funcName={handleNameValue} funcPrice={handlePriceValue} funcDescription={handleDescriptionValue} funcEditItem={handleEditItem} />
        )}
      </CardContent>
      <CustomAlert className={`fixed bottom-4 transition-all duration-500 ${success ? " right-4" : " -right-96"}`} variant={variantEnum.success} >
        <CheckCircleIcon />
        <AlertTitle className=' text-green-600'>
          Update Successfull
        </AlertTitle>
        <AlertDescription>
          Saving changes on {selectedItem?.name}
        </AlertDescription>
      </CustomAlert>
    </Card>
  )
}

export default ItemCatalog