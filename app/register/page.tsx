'use client'

import { Button } from '@/components/ui/button'
import { Field, FieldContent, FieldDescription, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { KeyRound, LogInIcon, Phone, RefreshCwIcon, User } from 'lucide-react'
import React, { useState } from 'react'
import { registerUser, UserInterface } from '../lib/user'
import UserLoginAlert, { variantEnum } from '../components/ui/UserLoginAlert'

const Page = () => {

    const [data, setdata] = useState<UserInterface>()
    const [username, setUsername] = useState<string>("")
    const [name, setName] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [isSubmit, setSubmit] = useState<boolean>(false)
    const [isInvalid, setInvalid] = useState<boolean>(false)

    const handleUsername = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUsername(e.target.value)
    }
    const handlename = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value)
    }
    const handlePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value)
    }

    const handleLogin = async () => {
        setSubmit(true)
        const data = await registerUser(username, password, name)
        if (data) {
            if (data.status) {
                setdata(data.data)
                setSubmit(false)
                setTimeout(() => {
                    location.href = '/'
                }, 512);
            } else {
                setInvalid(true)
                setSubmit(false)
            }
        }
    }

    return (
        <>
            <main className=' w-dvw h-full flex justify-center items-center -mt-24'>
                <section>
                    <form action="" className=' p-4 rounded-2xl shadow flex flex-col gap-4'>
                        <div className=''>
                            <span>Login to Kantinsatu</span>
                        </div>
                        <Field>
                            <FieldContent>
                                <FieldLabel>
                                    <User size={'16px'} />
                                    <span>
                                        Name
                                    </span>
                                </FieldLabel>
                                <Input type='text' placeholder='xxxx xxx' onChange={(e) => handlename(e)} />
                            </FieldContent>
                        </Field>
                        <Field>
                            <FieldContent>
                                <FieldLabel>
                                    <User size={'16px'} />
                                    <span>
                                        Username
                                    </span>
                                </FieldLabel>
                                <Input type='text' placeholder='vd-xxxx' onChange={(e) => handleUsername(e)} />
                            </FieldContent>
                        </Field>
                        <Field>
                            <FieldContent>
                                <FieldLabel>
                                    <KeyRound size={'16px'} />
                                    <span>
                                        Password
                                    </span>
                                </FieldLabel>
                                <Input type='password' placeholder='***' onChange={(e) => handlePassword(e)} />
                                <FieldDescription className='text-xs'>
                                    Enter 8 character unique password
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                        <div className=" flex justify-center gap-4 w-full items-center"
                            onClick={() => handleLogin()}>
                            <Field>
                                <FieldContent>
                                    {!isSubmit && (
                                        <Button type='button' size={'lg'}>
                                            <LogInIcon />
                                            <span>Submit</span>
                                        </Button>
                                    )}
                                    {isSubmit && (
                                        <Button type='button' size={'lg'} disabled>
                                            <RefreshCwIcon className=' animate-spin' />
                                            <span>Wait ...</span>
                                        </Button>
                                    )}
                                </FieldContent>
                            </Field>
                            <Field>
                                <FieldContent>
                                    <Button type='button' variant={'link'} size={'xs'} className={' transition-all duration-500 text-neutral-400 text-sm'}>
                                        <Phone />
                                        <span>Contact Admin</span>
                                    </Button>
                                </FieldContent>
                            </Field>
                        </div>
                    </form>
                </section>
            </main>
            {!isInvalid && data && (
                <UserLoginAlert className={`fixed bottom-4 transition-all duration-500 ${data ? " right-6" : " -right-96"}`}
                    variant={variantEnum.success} data={data} />
            )}
            <UserLoginAlert className={`fixed bottom-4 transition-all duration-500 ${isInvalid ? " right-6" : " -right-96"}`}
                variant={variantEnum.invalid} data={null} />
        </>
    )
}

export default Page