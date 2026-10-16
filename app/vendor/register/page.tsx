"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  EyeClosedIcon,
  EyeIcon,
  KeyRound,
  LogInIcon,
  Phone,
  PhoneIcon,
  RefreshCwIcon,
  User,
  UserKeyIcon,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { loginUser, registerVendor, UserInterface, VendorRegisterInterface } from "../../lib/user";
import UserLoginAlert, {
  variantEnum,
} from "../../components/ui/UserLoginAlert";
import { ButtonGroup } from "@/components/ui/button-group";
import { handleButtonHref } from "../../lib/external";
import { Textarea } from "@/components/ui/textarea";
import { getLatestVendor, VendorInterface } from "@/app/lib/vendor";
import { usePathname } from "next/navigation";

const Page = () => {
  const [data, setdata] = useState<VendorRegisterInterface>();

  const [username, setUsername] = useState<string>("");
  const [uniqueId, setUniqueId] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [contact, setContact] = useState<string>("");
  const [isSubmit, setSubmit] = useState<boolean>(false);
  const [isInvalid, setInvalid] = useState<boolean>(false);
  const [nameInvalid, setNameInvalid] = useState<boolean>();
  const [passwordInvalid, setPasswordInvalid] = useState<boolean>();
  const [ContactInvalid, setContactInvalid] = useState<boolean>();
  const [passwordShow, setPasswordShow] = useState<boolean>();

  const path = usePathname()

  useEffect(() => {
    const getLatest = async () => {
      const res = await getLatestVendor()
      if (res) {
        setUniqueId(res)
      }
    }
    getLatest()
  }, [])

  const handleUsername = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(e.target.value);
    if (e.target.value) {
      setNameInvalid(false);
    }
  };
  const handlePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (e.target.value) {
      setPasswordInvalid(false);
    }
  };

  const handleContact = (e: React.ChangeEvent<HTMLInputElement>) => {
    setContact(e.target.value);
    if (e.target.value) {
      setContactInvalid(false);
    }
  };

  const handleLogin = async () => {
    setSubmit(true);
    if (username && password.length >= 8 && contact.length >= 10 && uniqueId) {
      const data = await registerVendor(uniqueId, password, username, Number(contact));
      if (data) {
        if (data.status) {
          setdata(data.data);
          setSubmit(false);
          setTimeout(() => {
            location.href = "/";
          }, 512);
        } else {
          setInvalid(true);
          setSubmit(false);
        }
      }
    } else {
      const isNameInvalid = !username;
      const isPasswordInvalid = password.length < 8;
      const isContactInvalid = password.length < 10;

      setNameInvalid(isNameInvalid);
      setPasswordInvalid(isPasswordInvalid);
      setContactInvalid(isContactInvalid)
      setSubmit(false);
      return;
    }
  };

  const handleShowPassword = () => {
    setPasswordShow((passwordShow) => !passwordShow);
  };

  return (
    <>
      <main className=" w-dvw h-full flex flex-col gap-2 justify-center items-center -mt-24">
        <section>
          <form
            action=""
            className=" p-4 rounded-2xl shadow flex flex-col gap-4"
          >
            <div className="">
              <span>Register As vendor</span>
            </div>
            <Field>
              <FieldContent>
                <FieldLabel>
                  <UserKeyIcon size={"16px"} />
                  <span>Unique Id</span>
                </FieldLabel>
                <Input
                  type="text"
                  placeholder="vd-xxxx"
                  disabled
                  value={uniqueId}
                />
              </FieldContent>
            </Field>
            <Field className={nameInvalid ? "animate-pulse" : ""}>
              <FieldContent>
                <FieldLabel
                  className={
                    nameInvalid ? " text-red-600 border-red-200" : ""
                  }
                >
                  <User size={"16px"} />
                  <span>Name</span>
                </FieldLabel>
                <Input
                  type="text"
                  onChange={(e) => handleUsername(e)}
                  required
                  placeholder="Kantin ****"
                  className={
                    nameInvalid ? " text-red-600 border-red-200" : ""
                  }
                />
                {nameInvalid && (
                  <FieldError>Please insert a Name</FieldError>
                )}
              </FieldContent>
            </Field>
            <Field className={ContactInvalid ? "animate-pulse" : ""}>
              <FieldContent>
                <FieldLabel
                  className={
                    ContactInvalid ? " text-red-600 border-red-200" : ""
                  }
                >
                  <PhoneIcon size={"16px"} />
                  <span>Contact</span>
                </FieldLabel>
                <ButtonGroup className=' w-full'>
                  <Button disabled variant={'outline'}>
                    +
                  </Button>
                  <Input type="number" className=' w-full' placeholder='62***********' onChange={(e) => handleContact(e)} />
                </ButtonGroup>
                {ContactInvalid && (
                  <FieldError>Please Enter a valid contact number</FieldError>
                )}
              </FieldContent>
            </Field>
            <Field className={passwordInvalid ? "animate-pulse" : ""}>
              <FieldContent>
                <FieldLabel
                  className={
                    passwordInvalid ? " text-red-600 border-red-200" : ""
                  }
                >
                  <KeyRound size={"16px"} />
                  <span>Password</span>
                </FieldLabel>
                <ButtonGroup>
                  <Input
                    type={passwordShow ? "text" : "password"}
                    placeholder="***"
                    onChange={(e) => handlePassword(e)}
                    className={
                      passwordInvalid ? " text-red-600 border-red-200" : ""
                    }
                  />
                  <Button
                    variant={"outline"}
                    className={
                      passwordInvalid ? " text-red-600 border-red-200" : ""
                    }
                    onClick={() => handleShowPassword()}
                  >
                    {passwordShow && <EyeIcon />}
                    {!passwordShow && <EyeClosedIcon />}
                  </Button>
                </ButtonGroup>
                {passwordInvalid && (
                  <FieldError>Please Enter an 8 character password</FieldError>
                )}
              </FieldContent>
            </Field>
            <div
              className=" flex justify-center gap-4 w-full items-center"
              onClick={() => handleLogin()}
            >
              <Field>
                <FieldContent>
                  {!isSubmit && (
                    <Button type="submit" size={"lg"}>
                      <LogInIcon />
                      <span>Submit</span>
                    </Button>
                  )}
                  {isSubmit && (
                    <Button type="button" size={"lg"} disabled>
                      <RefreshCwIcon className=" animate-spin" />
                      <span>Wait ...</span>
                    </Button>
                  )}
                </FieldContent>
              </Field>
              <Field>
                <FieldContent>
                  <Button
                    type="button"
                    variant={"link"}
                    size={"xs"}
                    className={
                      " transition-all duration-500 text-neutral-400 text-sm"
                    }
                  >
                    <Phone />
                    <span>Contact Admin</span>
                  </Button>
                </FieldContent>
              </Field>
            </div>
          </form>
        </section>
        <Button
          variant={"link"}
          className={" text-left"}
          onClick={() => handleButtonHref("/register", path)}
        >
          Login Now
        </Button>
      </main>
      {/* {!isInvalid && data && (
        <UserLoginAlert
          className={`fixed bottom-4 transition-all duration-500 ${data ? " right-4" : " -right-96"}`}
          variant={variantEnum.success}
          data={data}
        />
      )} */}
      <UserLoginAlert
        className={`fixed bottom-4 transition-all duration-500 ${isInvalid ? " right-4" : " -right-96"}`}
        variant={variantEnum.invalid}
        data={null}
      />
    </>
  );
};

export default Page;
