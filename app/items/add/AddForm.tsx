'use client'

import CustomAlert from '@/app/components/ui/CustomAlert'
import { variantEnum } from '@/app/components/ui/UserLoginAlert'
import { itemsSelectInterface } from '@/app/lib/external'
import { addItem, VendorID } from '@/app/lib/items'
import { CloudinaryUploadInterface, uploadImage } from '@/app/lib/uploadImage'
import { UserInterface } from '@/app/lib/user'
import { getVendors, searchVendor, VendorInterface } from '@/app/lib/vendor'
import { AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Field, FieldContent, FieldDescription, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { CheckCircleIcon, PlusCircleIcon, RefreshCwIcon, StoreIcon, XCircleIcon } from 'lucide-react'
import React, { useEffect, useState } from 'react'

interface formInterface {
    user: UserInterface
    vendorIdentity?: VendorID
    isInline?: boolean
    closeFunc?:() => void
}

const AddForm = ({ user, vendorIdentity, isInline, closeFunc }: formInterface) => {
    const [image, setImage] = useState<string>('')
    const [vendor, setVendor] = useState<itemsSelectInterface[]>()
    const [isvendor, setVendorUser] = useState<boolean>()
    const [isLoad, setLoad] = useState<boolean>(false)
    const [isLoadPhoto, setLoadPhoto] = useState<boolean>(false)
    const [isSuccess, setSuccess] = useState<boolean>(false)
    const [isFailed, setFailed] = useState<boolean>(false)

    const [name, setName] = useState<string>("")
    const [price, setPrice] = useState<number>(0)
    const [desc, setDesc] = useState<string>("")
    const [type, setType] = useState<string>("")
    const [VendorId, setVendorId] = useState<VendorID | null>(vendorIdentity ? vendorIdentity : null)

    const [errorText, setErrorText] = useState<string>("")

    const typeSelect: itemsSelectInterface[] = [
        {
            label: "Select a type",
            value: null
        },
        {
            label: "Makanan",
            value: "Makanan"
        },
        {
            label: "Minuman",
            value: "Minuman"
        },
        {
            label: "Snacks",
            value: "Snack"
        },
        {
            label: "Lain - lain",
            value: "Lainnya"
        },
    ]

    useEffect(() => {
        const getVendor = async () => {
            const data = await getVendors() as VendorInterface[]

            const vendorItems: itemsSelectInterface[] = [
                {
                    label: "Select a vendor",
                    value: null
                }
            ]

            data.forEach((d) => {
                vendorItems.push({
                    label: d.name,
                    value: d._id
                })

                setVendor(vendorItems)
            })
        }
        const checkVendor = () => {
            if (user && user.role.toLowerCase() == "vendor") {
                return setVendorUser(false)
            } else {
                return setVendorUser(false)
            }
        }

        const getSingleVendor = async () => {
            if (user) {
                const response = await searchVendor(user._id ? user._id : '')
                const data = response
                if (data) {
                    setVendorId(data)
                }
            }
        }

        getVendor()
        checkVendor()
        getSingleVendor()
    }, [user])

    const handleImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
        setLoadPhoto(true)
        if (e.target.files) {
            const imageUpload: CloudinaryUploadInterface = await uploadImage(e.target.files[0], "kantin") as CloudinaryUploadInterface
            setImage(imageUpload.secure_url)
            if (imageUpload.secure_url) {
                setLoadPhoto(false)
            }
        }
    }

    const handleVendor = async (value: string | null) => {
        if (value) {
            const data = await searchVendor(value)
            if (data) setVendorId(data)
        }
    }

    const handleName = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.value) {
            setName(e.target.value)
        }
    }
    const handleDescription = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        if (e.target.value) {
            setDesc(e.target.value)
        }
    }
    const handlePrice = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.value) {
            setPrice(Number(e.target.value))
        }
    }
    const handleType = (value: string | null) => {
        if (value) {
            setType(value)
        }
    }

    const handleSubmit = async () => {
        const targetVendorId = VendorId || vendorIdentity;

        if (!targetVendorId) {
            return;
        }

        setLoad(true);
        try {
            if (!name || !desc || !image || !price || !type || !targetVendorId) {
                setFailed(true)
                setErrorText("Please fill all of the field")

                setTimeout(() => {
                    setFailed(false)
                }, 2000);

                return
            }
            const response = await addItem({
                name,
                description: desc,
                photo: image,
                price,
                type,
                vendorId: targetVendorId
            });
            if (response.toString() == "") {
                setFailed(true)
                setErrorText("Unknown Error, Please contact admin")

                setTimeout(() => {
                    setFailed(false)
                }, 2000);

                return
            } else {
                setSuccess(true)

                setTimeout(() => {
                    window.location.href = '/dashboard'
                }, 1500);

                setTimeout(() => {
                    setSuccess(false)
                }, 2000);

                return
            }
        } catch (error) {
            console.error("Error adding item:", error);
        } finally {
            setTimeout(() => {
                setLoad(false);
            }, 300);
        }
    };

    return (
        <form action="" className=' w-[80dvw] h-fit rounded-2xl shadow p-2'>
            <section className=' flex flex-col gap-4'>
                <section className=' flex justify-between items-center'>
                    <div className=" p-2 pe-4 rounded-full border border-Add new Itemsneutral-200 shadow flex gap-2 w-fit text-neutral-600 text-xs">
                        <PlusCircleIcon className=' text-neutral-400' size={'16px'} />
                        <span>Add new Items</span>
                    </div>
                    {/* <div className=" p-2 pe-4 rounded-full border border-neutral-200 shadow flex gap-2 w-fit text-neutral-600 text-xs">
                        <StoreIcon className=' text-neutral-400' size={'16px'} />
                        <span>XI - RPL</span>
                    </div> */}
                    {user.role.toLowerCase() == "vendor"}{
                        <div className=" p-2 pe-4 rounded-full border border-neutral-200 shadow flex gap-2 w-fit text-neutral-600 text-xs">
                            <StoreIcon className=' text-neutral-400' size={'16px'} />
                            <span>{user.name}</span>
                        </div>
                    }
                </section>
                <div className=" flex justify-center items-center gap-4 flex-row-reverse">
                    <Field>
                        <FieldContent>
                            <FieldLabel>
                                Choose Vendor
                            </FieldLabel>
                            {vendor && (
                                <Select items={vendor} onValueChange={(e: string | null) => handleVendor(e)}
                                    defaultValue={user.role.toLowerCase() == "vendor" ? user._id : undefined}
                                    disabled={user.role.toLowerCase() == "vendor"}>
                                    <SelectTrigger className={" w-full max-w-48"}>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>Vendor</SelectLabel>
                                        </SelectGroup>
                                        {vendor.map(((v, index) => {
                                            return (
                                                <SelectItem key={index} value={v.value}>
                                                    {v.label}
                                                </SelectItem>
                                            )
                                        }))}
                                    </SelectContent>
                                </Select>
                            )}
                        </FieldContent>
                    </Field>
                    <Field>
                        <FieldContent>
                            <FieldLabel>
                                Product{"'"}s Name
                            </FieldLabel>
                            <Input type='text' placeholder='Dimsum' onChange={(e) => handleName(e)} />
                        </FieldContent>
                    </Field>
                </div>
                <div className=" flex gap-2 justify-center items-center">
                    <img src={image ? image : `https://placehold.co/600x400?text=${isLoadPhoto ? 'Loading ...' : 'Add Photo'}`}
                        alt="" className=' rounded-lg h-12 object-cover aspect-video transition-all duration-500 shadow' />
                    <Field className=' transition-all duration-500'>
                        <FieldContent>
                            <FieldLabel>
                                Product{"'"}s Photo
                            </FieldLabel>
                            <Input type='file' accept='image/*' onChange={(e) => handleImage(e)} />
                        </FieldContent>
                    </Field>
                </div>
                <div className=" flex justify-center items-center gap-4">
                    <Field>
                        <FieldContent>
                            <FieldLabel>
                                Product{"'"}s Price
                            </FieldLabel>
                            <Input type='number' placeholder='Rp.xxxx' onChange={(e) => handlePrice(e)} />
                        </FieldContent>
                    </Field>
                    <Field>
                        <FieldContent>
                            <FieldLabel>
                                Product{"'"}s type
                            </FieldLabel>
                            {typeSelect && (
                                <Select items={typeSelect} onValueChange={(e: string | null) => handleType(e)}>
                                    <SelectTrigger className={" w-full max-w-48"}>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>Type</SelectLabel>
                                        </SelectGroup>
                                        {typeSelect.map(((v, index) => {
                                            return (
                                                <SelectItem key={index} value={v.value}>
                                                    {v.label}
                                                </SelectItem>
                                            )
                                        }))}
                                    </SelectContent>
                                </Select>
                            )}
                        </FieldContent>
                    </Field>
                </div>
                <Field>
                    <FieldContent>
                        <FieldLabel>
                            Product{"'"}s Description
                        </FieldLabel>
                        <Textarea onChange={(e) => handleDescription(e)}></Textarea>
                        <FieldDescription>
                            Type your product description here
                        </FieldDescription>
                    </FieldContent>
                </Field>
                <div className=" flex justify-between items-center gap-2">
                    {!isLoad && (
                        <Button type='button' className={' grow'} size={'xl'} onClick={() => handleSubmit()}>
                            <span>Submit</span>
                        </Button>
                    )}
                    {isLoad && (
                        <Button type='button' className={' grow'} size={'xl'} disabled>
                            <span>Wait ...</span>
                        </Button>
                    )}
                    {!isInline && (
                        <Button variant={'destructive'} size={'xl'}>
                            <RefreshCwIcon />
                            <span>Reset</span>
                        </Button>
                    )}
                    {isInline && closeFunc && (
                        <Button variant={'outline'} size={'xl'} onClick={() => closeFunc()}>
                            <XCircleIcon />
                            <span>Close</span>
                        </Button>
                    )}
                </div>
            </section>
            <CustomAlert className={`fixed bottom-4 ${isSuccess ? " right-4" : " -right-96"}`} variant={variantEnum.success} >
                <CheckCircleIcon />
                <AlertTitle className=' text-green-600'>
                    Add Item Successfull
                </AlertTitle>
                <AlertDescription>
                    Succesfully Add {name ? name : "Something"} to your Items
                </AlertDescription>
            </CustomAlert>
            <CustomAlert className={`fixed bottom-4 ${isFailed ? " right-4" : " -right-96"}`} variant={variantEnum.invalid} >
                <CheckCircleIcon />
                <AlertTitle className=''>
                    Failed to add item
                </AlertTitle>
                <AlertDescription>
                    {errorText}
                </AlertDescription>
            </CustomAlert>
        </form>
    )
}

export default AddForm