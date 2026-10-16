'use client'

import { Button } from '@/components/ui/button'
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { AtSignIcon, EyeClosedIcon, EyeIcon, KeyRound, LogInIcon, Phone, RefreshCwIcon, User } from 'lucide-react'
import React, { useState } from 'react'
import { registerUser, UserInterface } from '../lib/user'
import UserLoginAlert, { variantEnum } from '../components/ui/UserLoginAlert'
import { handleButtonHref } from '../lib/external'
import { ButtonGroup } from '@/components/ui/button-group'
import { usePathname } from 'next/navigation'

const Page = () => {

    const [data, setdata] = useState<UserInterface>()
    const [username, setUsername] = useState<string>("")
    const [name, setName] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [isSubmit, setSubmit] = useState<boolean>(false)
    const [isInvalid, setInvalid] = useState<boolean>(false)
    const [usernameInvalid, setUsernameInvalid] = useState<boolean>()
    const [passwordInvalid, setPasswordInvalid] = useState<boolean>()
    const [nameInvalid, setNameInvalid] = useState<boolean>()
    const [passwordShow, setPasswordShow] = useState<boolean>()

    const path = usePathname()

    const handleUsername = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUsername(e.target.value)
        setUsernameInvalid(false)
    }
    const handlename = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value)
        setNameInvalid(false)
    }
    const handlePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value)
        setPasswordInvalid(false)
    }

    const handleLogin = async () => {
        setSubmit(true)
        if (username && password && name &&
            !username.includes(" ") && name.length >= 4 && password.length >= 8
        ) {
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
        } else {
            if (username.includes(" ") || !username) {
                setUsernameInvalid(true)
            }
            if (name.length < 4) {
                setNameInvalid(true)
            }
            if (password.length < 8) {
                setPasswordInvalid(true)
            }
            setSubmit(false)
        }
    }

    const handleShowPassword = () => {
        setPasswordShow(prev => !prev)
    }

    return (
        <>
            <main className=' w-dvw h-full flex flex-col gap-2 justify-center items-center -mt-20'>
                <section>
                    <form action="" className=' p-4 rounded-2xl shadow flex flex-col gap-4'>
                        <div className=''>
                            <span>Register to TemooIn</span>
                        </div>
                        <Field>
                            <FieldContent>
                                <FieldLabel className={nameInvalid ? " text-red-600 border-red-200" : ""}>
                                    <User size={'16px'} />
                                    <span>
                                        Name
                                    </span>
                                </FieldLabel>
                                <Input type='text' onChange={(e) => handlename(e)}
                                    className={nameInvalid ? " text-red-600 border-red-200" : ""} />
                                {nameInvalid && (
                                    <FieldError>
                                        4 Char Minimum
                                    </FieldError>
                                )}
                            </FieldContent>
                        </Field>
                        <Field>
                            <FieldContent>
                                <FieldLabel className={usernameInvalid ? " text-red-600 border-red-200" : ""}>
                                    <AtSignIcon size={'16px'} />
                                    <span>
                                        Username
                                    </span>
                                </FieldLabel>
                                <Input type='text' onChange={(e) => handleUsername(e)}
                                    className={usernameInvalid ? " text-red-600 border-red-200" : ""} />
                                {usernameInvalid && (
                                    <FieldError>
                                        Username can`t contain space
                                    </FieldError>
                                )}
                            </FieldContent>
                        </Field>
                        <Field className={passwordInvalid ? "animate-pulse" : ""}>
                            <FieldContent>
                                <FieldLabel className={passwordInvalid ? " text-red-600 border-red-200" : ""}>
                                    <KeyRound size={'16px'} />
                                    <span>
                                        Password
                                    </span>
                                </FieldLabel>
                                <ButtonGroup>
                                    <Input type={passwordShow ? "text" : "password"} placeholder='***' onChange={(e) => handlePassword(e)}
                                        className={passwordInvalid ? " text-red-600 border-red-200" : ""} />
                                    <Button variant={'outline'} className={passwordInvalid ? " text-red-600 border-red-200" : ""}
                                        onClick={() => handleShowPassword()}>
                                        {passwordShow && (
                                            <EyeIcon />
                                        )}
                                        {!passwordShow && (
                                            <EyeClosedIcon />
                                        )}
                                    </Button>
                                </ButtonGroup>
                                {passwordInvalid && (
                                    <FieldError>
                                        Please Enter an 8 character password
                                    </FieldError>
                                )}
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
                <Button variant={'link'} className={' text-left'} onClick={() => handleButtonHref('/login', path)}>
                    Sign In
                </Button>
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