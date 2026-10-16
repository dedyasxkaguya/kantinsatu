import { formatCurrency } from '@/app/lib/currency'
import { updateItem } from '@/app/lib/items'
import { diffForHuman } from '@/app/lib/time'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { ArrowDownAZIcon, ArrowDownIcon, ArrowUpAzIcon, ArrowUpIcon, CalendarArrowDownIcon, CheckCircleIcon, CookieIcon, DollarSignIcon, EllipsisIcon, GlassWaterIcon, SaladIcon, SquarePenIcon } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import CustomAlert, { variantEnum } from '../../ui/CustomAlert'
import { AlertDescription, AlertTitle } from '@/components/ui/alert'
import { getVendorDashboardData } from '@/app/lib/vendor'
import { deleteOrder, OrderInterface, updateOrderApprove, updateOrderReject } from '@/app/lib/order'
import OrderModal from '../OrderModal'
import { getDashboardData } from '@/app/lib/admin'
import OrVeNiSkeleton from '../../skeleton/OrVeNiSkeleton'
import { handleButtonHref } from '@/app/lib/external'
import { usePathname } from 'next/navigation'

interface itemCataloginterface {
  isAdmin?: boolean
}

const OrderCatalog = ({ isAdmin }: itemCataloginterface) => {

  const [items, setItems] = useState<OrderInterface[]>()
  const [selectedItem, setSelectedItem] = useState<OrderInterface | null>()
  const [deletedItem, setDeletedItem] = useState<OrderInterface | null>()
  const [filteredData, setData] = useState<OrderInterface[]>(items || [])
  const [apiHit, setHitCount] = useState<number>(0)

  const path = usePathname()

  useEffect(() => {
    const getData = async () => {
      if (!isAdmin) {
        const data = await getVendorDashboardData()
        if (data) {
          setItems(data.vendorOrders)
          setData(data.vendorOrders)
        }
      } else if (isAdmin) {
        const res = await getDashboardData()
        if (res) {
          const data = res.data
          console.log("admin", data)
          if (data) {
            setItems(data.orders)
            setData(data.orders)
          }
        }
      }
    }
    getData()
  }, [apiHit])

  const [isAlphabetUp, setAlphabetUp] = useState<boolean>(false)
  const [isPriceUp, setPriceUp] = useState<boolean>(false)
  const [isDateUp, setDateUp] = useState<boolean>(false)

  const [isAlphabetFilter, setAlphabetFilter] = useState<boolean>(false)
  const [isPriceFilter, setPriceFilter] = useState<boolean>(false)
  const [isDateFilter, setDateFilter] = useState<boolean>(false)
  const [isShow, setShow] = useState<boolean>(false)

  const [load, setLoad] = useState<boolean>(false)
  const [success, setSuccess] = useState<boolean>(false)

  const handleNameFilter = (e: React.ChangeEvent<HTMLInputElement>) => {
    const itemsSorted = items?.filter(a => {
      return a.name.toLowerCase().includes(e.target.value.toLowerCase()) || a.itemId.name.toLowerCase().includes(e.target.value.toLowerCase())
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
      const itemsSorted = items?.sort((a, b) => a.itemId.price - b.itemId.price)
      setPriceUp(false)
      if (itemsSorted) {
        setData(itemsSorted)
      }
    } else {
      const itemsSorted = items?.sort((a, b) => b.itemId.price - a.itemId.price)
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

  const show = (data: OrderInterface) => {
    setSelectedItem(data)
    setShow(true)
  }

  const close = () => {
    setShow(false)
    setSelectedItem(null)
  }

  const handleApprove = async (id: string) => {
    setLoad(true)
    if (id) {
      const res = await updateOrderApprove(id)
      if (res && res.status) {
        setSuccess(true)
        setTimeout(() => {
          setLoad(false)
          setHitCount(apiHit => apiHit += 1)
        }, 500);
      } else {
        setTimeout(() => {
          setLoad(false)
        }, 256);
      }
    } else {
      setTimeout(() => {
        setLoad(false)
      }, 256);
    }
    close()
  }

  const handleReject = async (id: string) => {
    setLoad(true)
    if (id) {
      const res = await updateOrderReject(id)
      if (res && res.status) {
        setSuccess(true)
        setTimeout(() => {
          setLoad(false)
          setHitCount(apiHit => apiHit += 1)
        }, 500);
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
    close()
  }

  const handleDelete = async (item: OrderInterface) => {
    const data = await deleteOrder(item._id)
    setDeletedItem(item)
    if (data) {
      setTimeout(() => {
        setHitCount((prev) => prev + 1)
      }, 500);
      setTimeout(() => {
        setDeletedItem(null)
      }, 1000);
    }
  }

  return (
    <Card className=' col-span-4'>
      <CardHeader>
        <CardTitle>
          Order{"'"}s Catalog - <span className=' text-neutral-400 font-light'>{items?.length} Order</span>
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
              <div className={`flex justify-between ${deletedItem?._id === a._id ? " opacity-50" : ""}`} key={index}>
                <div className=" flex gap-2 items-center w-fit justify-start max-w-[60%]">
                  <Button variant={'secondary'} size={'sm'} onClick={() => show(a)}>
                    <SquarePenIcon />
                  </Button>
                  <div className=" w-[72%]" onClick={() => handleButtonHref(`/orders/${a._id}`, path)}>
                    <p className=' w-full text-ellipsis text-left truncate'>{a.name}</p>
                    <p className=' text-[8px] text-neutral-400'>{diffForHuman(a.updatedAt)}</p>
                  </div>
                  <div className=" rounded-full bg-green-100 text-green-600 p-1"
                    onClick={() => handleButtonHref(`/orders/${a._id}`, path)}>
                    {a.itemId?.type.toLowerCase() == "makanan"
                      ? <SaladIcon size={'12px'} />
                      : a.itemId?.type.toLowerCase() == "minuman"
                        ? <GlassWaterIcon size={'12px'} />
                        : a.itemId?.type.toLowerCase() == "snack"
                          ? <CookieIcon size={'12px'} />
                          : <EllipsisIcon size={'12px'} />}
                  </div>
                </div>
                <p onClick={()=>handleButtonHref(`/orders/${a._id}`, path)}>{formatCurrency(a.itemId?.price)}</p>
              </div>
            )
          })}
        </section>
        {selectedItem && (
          <OrderModal data={selectedItem} load={load} isShow={isShow} funcClose={close} funcDelete={handleDelete}
            funcApproveItem={handleApprove} funcrejectItem={handleReject} />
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

export default OrderCatalog