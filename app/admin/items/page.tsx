'use client'

import ItemModal from '@/app/components/layout/ItemModal'
import ItemTableRowSkeleton from '@/app/components/skeleton/ItemRowTableSkeleton'
import CustomAlert from '@/app/components/ui/CustomAlert'
import ItemTableRow from '@/app/components/ui/ItemTableRow'
import { variantEnum } from '@/app/components/ui/UserLoginAlert'
import { AdminDashboardData, getDashboardData } from '@/app/lib/admin'
import { itemsSelectInterface } from '@/app/lib/external'
import { deleteItem, ItemInterface, updateItem } from '@/app/lib/items'
import { diffForHuman } from '@/app/lib/time'
import { checkUser, UserInterface } from '@/app/lib/user'
import { getVendorDashboardData, VendorDashboardInterfaceData } from '@/app/lib/vendor'
import { AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { ArrowDownAZIcon, ArrowDownZAIcon, CalendarClockIcon, CheckCircleIcon, InfoIcon, SquarePenIcon, TableIcon, Trash2Icon } from 'lucide-react'
import React, { useEffect, useState } from 'react'

const Page = () => {

    const [user, setUser] = useState<UserInterface>()
    const [data, setdata] = useState<AdminDashboardData>()
    const [sorteddata, setSortedData] = useState<ItemInterface[]>()
    const [selectedItem, setSelectedItem] = useState<ItemInterface | null>()
    const [deletedItem, setDeletedItem] = useState<ItemInterface | null>(null)

    const [apiHit, setAPICount] = useState<number>(0)
    const [nameAsc, setNameAsc] = useState<boolean>(false)
    const [isNameSort, setNameSort] = useState<boolean>(false)
    const [isShow, setShow] = useState<boolean>(false)
    const [load, setLoad] = useState<boolean>(false)
    const [success, setSuccess] = useState<boolean>(false)
    const [nameValue, setNameValue] = useState<string>()
    const [priceValue, setPriceValue] = useState<number>()
    const [typeValue, setTypeValue] = useState<string>()
    const [descriptionValue, setDescriptionValue] = useState<string>()
    const [searchFocus, setSearchFocus] = useState<boolean>(false)
    const [query, setQuery] = useState<string>("")

    useEffect(() => {
        const getUser = async () => {
            const data = await checkUser()

            if (data) setUser(data)
        }
        const getAdminData = async () => {
            const data = await getDashboardData()
            console.log(data)
            if (data) {
                setdata(data.data)
                setSortedData(data.data.items)
                console.log(data.data.items)
            }
        }
        getUser()
        getAdminData()
    }, [apiHit])

    const hitApi = () => {
        setAPICount((apiHit) => apiHit + 1)
    }

    const handleShowDelete = async (a: ItemInterface) => {
        setDeletedItem(a)
    }
    const handleCloseDelete = async () => {
        setDeletedItem(null)
    }
    const handleDelete = async () => {
        if (deletedItem) {
            const data = await deleteItem(deletedItem?._id)
            if (data) {
                setTimeout(() => {
                    hitApi()
                }, 500);
            }

            setDeletedItem(null)
        }
        setDeletedItem(null)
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
        setSelectedItem(null)
        setShow(false)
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
                    hitApi()
                    close()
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
    const handlePage = (a: string) => {
        window.location.href = `/item/${a}`
    }

    const sortName = () => {
        setNameSort(true)
        if (!data?.items) return;

        const sorted = [...data.items].sort((a, b) => {
            return nameAsc
                ? b.name.localeCompare(a.name)
                : a.name.localeCompare(b.name)
        });

        setSortedData(sorted)
        setNameAsc(prev => !prev)
    };

    const handleFocusSearch = (e: React.FocusEvent<HTMLInputElement>) => {
        setSearchFocus(true)
    }

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setQuery(e.target.value)
    }

    return (
        <main className=' p-2 max-w-full'>
            <section className=' flex flex-col justify-center items-center gap-2'>
                <div className=" flex w-full gap-2 justify-between">
                    <Button className=" flex gap-2 items-center" variant={'outline'} disabled>
                        <TableIcon size={'16px'} />
                        {!searchFocus && (
                            <p>Manage Items</p>
                        )}
                    </Button>
                    <div className=" flex items-center gap-2 w-full">
                        <Field>
                            <Input placeholder='Search' onFocus={(e) => handleFocusSearch(e)} onChange={(e) => handleSearch(e)}
                                className={'grow w-full'} />
                        </Field>
                        <Button onClick={() => sortName()} size={'default'}
                            variant={isNameSort ? 'default' : 'outline'}>
                            {!nameAsc && (
                                <ArrowDownAZIcon />
                            )}
                            {nameAsc && (
                                <ArrowDownZAIcon />
                            )}
                        </Button>
                    </div>
                </div>
                <Table>
                    <TableHeader>
                    </TableHeader>
                    <TableBody>
                        {!sorteddata && Array.from({ length: 12 }).map((a, index) => {
                            return(
                                <ItemTableRowSkeleton key={index}/>
                            )
                        })}
                        {sorteddata &&
                            sorteddata.filter((a) => { return a.name.toLowerCase().includes(query.toLowerCase()) }).map((a, index) => {
                                return (
                                    <ItemTableRow key={index} a={a} deletedItem={deletedItem} handlePage={handlePage}
                                        handleShowDelete={handleShowDelete} show={show} />
                                )
                            })}
                    </TableBody>
                </Table>
                {selectedItem && (
                    <ItemModal data={selectedItem} load={load} isShow={isShow} funcClose={close}
                        funcName={handleNameValue} funcPrice={handlePriceValue} funcDescription={handleDescriptionValue}
                        funcEditItem={handleEditItem} funcType={handleTypeValue} typeSelect={typeSelect} />
                )}
                <CustomAlert className={`fixed bottom-4 transition-all duration-500 ${deletedItem ? " right-4" : " -right-96"}`} variant={variantEnum.invalid} >
                    <InfoIcon />
                    <AlertTitle className=' text-red-600'>
                        Are You Sure
                    </AlertTitle>
                    <AlertDescription className=' flex flex-col'>
                        <div className="">
                            Deleting Item {deletedItem?.name}
                        </div>
                        <div className=" flex gap-2 w-full">
                            <Button className={'grow'} size={'lg'} variant={'destructive'}
                                onClick={() => handleDelete()}>
                                Yes
                            </Button>
                            <Button className={'grow'} size={'lg'} variant={'outline'}
                                onClick={() => handleCloseDelete()}>
                                Cancel
                            </Button>
                        </div>
                    </AlertDescription>
                </CustomAlert>
            </section>
        </main>
    )
}

export default Page