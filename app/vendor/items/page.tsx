'use client'

import ItemModal from '@/app/components/layout/ItemModal'
import CustomAlert from '@/app/components/ui/CustomAlert'
import { variantEnum } from '@/app/components/ui/UserLoginAlert'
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
    const [data, setdata] = useState<VendorDashboardInterfaceData>()
    const [sorteddata, setSortedData] = useState<ItemInterface[]>()
    const [selectedItem, setSelectedItem] = useState<ItemInterface | null>()
    const [deletedItem, setDeletedItem] = useState<ItemInterface | null>()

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
        const getVendorData = async () => {
            const data = await getVendorDashboardData()
            console.log(data)
            if (data) {
                setdata(data)
                setSortedData(data.items)
                console.log(data.items)
            }
        }
        getUser()
        getVendorData()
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
        <main className=' p-4'>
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
                        {sorteddata &&
                            sorteddata.filter((a) => { return a.name.toLowerCase().includes(query.toLowerCase()) }).map((a, index) => {
                                return (
                                    <TableRow key={index} className={`${deletedItem?._id == a._id ? " opacity-50" : ""}`}>
                                        <TableCell className=''>
                                            <Button size={'xs'} variant={'secondary'}
                                                onClick={() => show(a)}>
                                                <SquarePenIcon />
                                            </Button>
                                        </TableCell>
                                        <TableCell
                                            onClick={() => handlePage(a._id)}>
                                            <Tooltip>
                                                <TooltipTrigger className={''}>
                                                    <div className=' max-w-full text-ellipsis truncate text-xs flex justify-start items-center gap-4'>
                                                        <img src={a.photo} alt="" className=' h-6 aspect-video object-cover rounded' />
                                                        <div className=" w-full flex flex-col justify-center items-start">
                                                            <p className=' m-0'>{a.name}</p>
                                                            <p className=' text-neutral-400 font-light'>
                                                                <CalendarClockIcon size={'8px'} className=' inline me-1' />
                                                                <span className=' text-[8px]'>{diffForHuman(a.updatedAt)}</span>
                                                            </p>
                                                        </div>
                                                    </div>
                                                </TooltipTrigger>
                                                <TooltipContent side='right' className={'mx-4'}>
                                                    <p>Go to Item{"'"}s page</p>
                                                </TooltipContent>
                                            </Tooltip>
                                        </TableCell>
                                        {/* <TableCell className=' text-xs'>{a.qty}</TableCell> */}
                                        <TableCell className=' flex justify-center gap-2'>
                                            <Button className={''} variant={'destructive'} size={'xs'} onClick={() => handleShowDelete(a)}>
                                                <Trash2Icon />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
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