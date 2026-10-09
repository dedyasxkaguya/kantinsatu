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
  RefreshCwIcon,
  User,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { loginUser, UserInterface } from "../../lib/user";
import UserLoginAlert, {
  variantEnum,
} from "../../components/ui/UserLoginAlert";
import { ButtonGroup } from "@/components/ui/button-group";
import { handleButtonHref } from "../../lib/external";
import { Textarea } from "@/components/ui/textarea";
import { getLatestVendor } from "@/app/lib/vendor";

const Page = () => {
  const [data, setdata] = useState<UserInterface>();

  const [username, setUsername] = useState<string>("");
  const [uniqueId, setUniqueId] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isSubmit, setSubmit] = useState<boolean>(false);
  const [isInvalid, setInvalid] = useState<boolean>(false);
  const [usernameInvalid, setUsernameInvalid] = useState<boolean>();
  const [passwordInvalid, setPasswordInvalid] = useState<boolean>();
  const [passwordShow, setPasswordShow] = useState<boolean>();

  useEffect(()=>{
    const getLatest = async () => {
      const res = await getLatestVendor()
      console.log(res)
      if(res){
        setUniqueId(res)
      }
    }
    getLatest()
  },[])
  
  const handleUsername = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(e.target.value);
    if (e.target.value) {
      setUsernameInvalid(false);
    }
  };
  const handlePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (e.target.value) {
      setPasswordInvalid(false);
    }
  };

  const handleLogin = async () => {
    setSubmit(true);
    if (username && password) {
      const data = await loginUser(username, password);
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
      if (!username && password.length < 8) {
        setUsernameInvalid(true);
        setPasswordInvalid(true);
      } else if (!username) {
        setUsernameInvalid(true);
      } else if (password.length < 8) {
        setPasswordInvalid(true);
      }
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
            <Field className={usernameInvalid ? "animate-pulse" : ""}>
              <FieldContent>
                <FieldLabel
                  className={
                    usernameInvalid ? " text-red-600 border-red-200" : ""
                  }
                >
                  <User size={"16px"} />
                  <span>Unique Id</span>
                </FieldLabel>
                <Input
                  type="text"
                  placeholder="vd-xxxx"
                  className={
                    usernameInvalid ? " text-red-600 border-red-200" : ""
                  }
                  disabled
                  value={uniqueId}
                />
                {usernameInvalid && (
                  <FieldError>Please insert a unique ID</FieldError>
                )}
              </FieldContent>
            </Field>
            <Field className={usernameInvalid ? "animate-pulse" : ""}>
              <FieldContent>
                <FieldLabel
                  className={
                    usernameInvalid ? " text-red-600 border-red-200" : ""
                  }
                >
                  <User size={"16px"} />
                  <span>Name</span>
                </FieldLabel>
                <Input
                  type="text"
                  placeholder="vd-xxxx"
                  onChange={(e) => handleUsername(e)}
                  required
                  className={
                    usernameInvalid ? " text-red-600 border-red-200" : ""
                  }
                />
                {usernameInvalid && (
                  <FieldError>Please insert a Name</FieldError>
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
                  <span>Contact</span>
                </FieldLabel>
                <Input
                  type={"number"}
                  placeholder="081234567890"
                  onChange={(e) => handlePassword(e)}
                  className={
                    passwordInvalid ? " text-red-600 border-red-200" : ""
                  }
                />
                {passwordInvalid && (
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
          onClick={() => handleButtonHref("/register")}
        >
          Login Now
        </Button>
      </main>
      {!isInvalid && data && (
        <UserLoginAlert
          className={`fixed bottom-4 transition-all duration-500 ${data ? " right-4" : " -right-96"}`}
          variant={variantEnum.success}
          data={data}
        />
      )}
      <UserLoginAlert
        className={`fixed bottom-4 transition-all duration-500 ${isInvalid ? " right-4" : " -right-96"}`}
        variant={variantEnum.invalid}
        data={null}
      />
    </>
  );
};

export default Page;
