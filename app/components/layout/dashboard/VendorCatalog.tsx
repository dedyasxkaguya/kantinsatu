import { diffForHuman } from '@/app/lib/time'
import { updateVendor, VendorInterface } from '@/app/lib/vendor'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle2Icon, CheckCircleIcon, LoaderCircleIcon, PhoneOutgoingIcon, SquarePenIcon, XIcon } from 'lucide-react'
import React, { useState } from 'react'
import Modal from '../../ui/Modal'
import { Field, FieldContent, FieldDescription } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import CustomAlert from '../../ui/CustomAlert'
import { AlertDescription, AlertTitle } from '@/components/ui/alert'
import { variantEnum } from '../../ui/UserLoginAlert'
import OrVeNiSkeleton from '../../skeleton/OrVeNiSkeleton'
import { handleButtonHref } from '@/app/lib/external'
import { usePathname } from 'next/navigation'

const VendorCatalog = (data: { vendors: VendorInterface[] }) => {

    const [selectedItem, setSelectedItem] = useState<VendorInterface>()

    const [nameValue, setNameValue] = useState<string>()
    const [contactValue, setContactValue] = useState<string>()
    const [descriptionValue, setDescriptionValue] = useState<string>()

    const [isShow, setShow] = useState<boolean>(false)
    const [load, setLoad] = useState<boolean>(false)
    const [success, setSuccess] = useState<boolean>(false)

    const path = usePathname()

    const show = (data: VendorInterface) => {
        setShow(true)
        setSelectedItem(data)
        setNameValue(data.name)
        setContactValue(data.contact)
        setDescriptionValue(data.description)
    }

    const close = () => {
        setShow(false)
    }

    const handleNameValue = (e: React.ChangeEvent<HTMLInputElement>) => {
        setNameValue(e.target.value)
    }
    const handleContactValue = (e: React.ChangeEvent<HTMLInputElement>) => {
        setContactValue(e.target.value)
    }
    const handleDescriptionValue = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setDescriptionValue(e.target.value)
    }

    const handleEditItem = async (id: string) => {
        setLoad(true)
        if (nameValue && contactValue && descriptionValue) {
            const res = await updateVendor(
                id, nameValue, descriptionValue, contactValue,
            )
            if (res && res.status) {
                setSuccess(true)
                setTimeout(() => {
                    setLoad(false)
                    window.location.reload()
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
    }

    return (
        <Card className=' col-span-4'>
            <CardHeader>
                <CardTitle>
                    Vendor{"'"}s Catalog
                </CardTitle>
            </CardHeader>
            <CardContent className=' max-h-[24dvh] overflow-y-scroll'>
                <section className=' flex flex-col gap-4'>
                    {!data && Array.from({ length: 6 }).map((a, index) => {
                        return (
                            <OrVeNiSkeleton key={index} />
                        )
                    })}
                    {data.vendors.map((a, index) => {
                        return (
                            <div className=" flex justify-between" key={index}>
                                <div className=" flex gap-2 items-center">
                                    <Button variant={'secondary'} size={'xs'} onClick={() => show(a)}>
                                        <SquarePenIcon />
                                    </Button>
                                    <div className="">
                                        <p>{a.name}</p>
                                        <p className=' text-[8px] text-neutral-400'>{diffForHuman(a.updatedAt)}</p>
                                    </div>
                                </div>
                                <Button 
                                variant={'success'}
                                onClick={()=>handleButtonHref(`https://wa.me/${a.contact}`, path)}
                                className=" p-1 px-4 bg-green-100 text-green-600 flex rounded-full gap-2 items-center">
                                    <PhoneOutgoingIcon size={'12px'} />
                                    <p className=' text-sm'>{a.contact}</p>
                                </Button>
                            </div>
                        )
                    })}
                </section>
            </CardContent>
            <Modal className={`${isShow ? " opacity-100 translate-y-0 z-10" : " opacity-0 translate-y-12 -z-50"}
          flex flex-col gap-4 min-w-[88dvw] w-fit bg-neutral-100/88`} >
                <section className=" flex flex-col">
                    <div className=" grid gap-2 grid-cols-2 ">
                        {/* <img src={selectedItem?.photo} alt="" className=' rounded shadow object-cover aspect-video w-full col-span-2' /> */}
                        <Field className=' gap-1'>
                            <FieldContent>
                                <Input defaultValue={selectedItem?.name} onChange={(e) => handleNameValue(e)} className='bg-neutral-100' />
                            </FieldContent>
                            <FieldDescription>
                                Vendor{"'"}s Name
                            </FieldDescription>
                        </Field>
                        <Field className=' gap-1'>
                            <FieldContent>
                                <Input defaultValue={selectedItem?.contact} onChange={(e) => handleContactValue(e)} className='bg-neutral-100' />
                            </FieldContent>
                            <FieldDescription>
                                Vendor{"'"}s contact
                            </FieldDescription>
                        </Field>
                        <Field className=' gap-1 bg-neutral-100 col-span-2'>
                            <FieldContent>
                                <Textarea
                                    onChange={(e) => handleDescriptionValue(e)}
                                    defaultValue={selectedItem?.description}
                                />
                            </FieldContent>
                            <FieldDescription>
                                Item{"'"}s description
                            </FieldDescription>
                        </Field>
                    </div>
                </section>
                <section className=' flex gap-2 w-full'>
                    {selectedItem && (
                        <Button className={' grow'} variant={'default'} size={'xl'} onClick={() => handleEditItem(selectedItem._id)}>
                            {load && (
                                <>
                                    <LoaderCircleIcon className=' animate-spin' />
                                    <p>Wait ...</p>
                                </>
                            )}
                            {!load && (
                                <>
                                    <CheckCircle2Icon />
                                    <p>Confirm</p>
                                </>
                            )}
                        </Button>
                    )}
                    <Button className={''} variant={'outline'} size={'xl'} onClick={() => close()}>
                        <XIcon />
                        <p>Close</p>
                    </Button>
                </section>
            </Modal>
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

export default VendorCatalog