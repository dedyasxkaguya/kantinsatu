"use client";

import CommentSkeleton from "@/app/components/skeleton/CommentSkeleton";
import CustomAlert from "@/app/components/ui/CustomAlert";
import { variantEnum } from "@/app/components/ui/UserLoginAlert";
import { addComment } from "@/app/lib/comment";
import { formatCurrency } from "@/app/lib/currency";
import { getUserFavorites, UserFavoriteInterface } from "@/app/lib/favorite";
import {
  addFavorite,
  checkFavoriteItem,
  findItem,
  ItemInterface,
} from "@/app/lib/items";
import { addOrder, addOrders } from "@/app/lib/order";
import { diffForHuman } from "@/app/lib/time";
import { checkUser, UserInterface } from "@/app/lib/user";
import { addUserOrder } from "@/app/lib/userOrder";
import Orderpage from "@/app/order/Orderpage";
import OrderSend from "@/app/order/OrderSend";
import { AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  ChevronLeftCircleIcon,
  HeartIcon,
  PlaneIcon,
  SendIcon,
  XCircleIcon,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

const Page = () => {
  const params = useParams();
  const { id } = params;

  const [userData, setUser] = useState<UserInterface>();
  const [item, setItem] = useState<ItemInterface>();
  const [favData, setFavData] = useState<UserFavoriteInterface[]>();

  const [load, setLoad] = useState<boolean>(false);
  const [loadComment, setLoadComment] = useState<boolean>(false);
  const [show, setShow] = useState<boolean>(true);
  const [showField, setShowField] = useState<boolean>(false);
  const [showSend, setShowSend] = useState<boolean>(false);
  const [favorited, setfavorited] = useState<boolean>(false);
  const [qtyValue, setQtyValue] = useState<number>(0);
  const [apiHit, setAPICount] = useState<number>(0);

  const [nameValue, setNameValue] = useState<string>();
  const [classNameValue, setClassNameValue] = useState<string>();
  const [contactValue, setContactValue] = useState<string>();
  const [noteValue, setNoteValue] = useState<string>();
  const [errorText, setErrorText] = useState<string | null>();
  const [commentValue, setCommentValue] = useState<string>();

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const getUser = async () => {
      const data = await checkUser();
      setUser(data);
    };
    getUser();
    const getItemData = async () => {
      if (id) {
        const response = await findItem(id.toString());
        if (response) {
          const data = response.data;
          setItem(data);
          const res = await getUserFavorites();
          if (res) {
            setFavData(res.data);
            setfavorited(await checkFavoriteItem(data._id, res.data));
          }
        } else {
          return;
        }
      } else {
        return;
      }
    };
    getItemData();
  }, [id, apiHit]);

  const handleAvatar = (a: string) => {
    const splitted = a.split("-");
    const avatarText = splitted[1][0] + splitted[1][1];

    return avatarText;
  };
  const handleAvatarSingle = (a: string) => {
    const avatarText = a[0] + a[1];

    return avatarText;
  };

  const handleNextButton = () => {
    setShow((prev) => !prev);
    setShowField((prev) => !prev);
  };

  const handleItemQty = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (Number(e.target.value) <= 0) {
      setQtyValue(0);
      return;
    } else {
      setQtyValue(Number(e.target.value));
    }
  };

  const handleName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNameValue(e.target.value);
  };
  const handleClassName = (e: string) => {
    setClassNameValue(e);
  };
  const handleContact = (e: React.ChangeEvent<HTMLInputElement>) => {
    setContactValue(e.target.value);
  };
  const handleNote = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNoteValue(e.target.value);
  };

  const handleFavorite = async () => {
    if (item && favData) {
      addFavorite(item._id);
      setfavorited(true);
    }
  };

  const handleSubmitOrder = async () => {
    setLoad(true);
    if (nameValue && classNameValue && contactValue && qtyValue && item) {
      if (contactValue.length < 9) {
        setErrorText("Please insert correct telephone number");
        setTimeout(() => {
          setErrorText(null);
        }, 2560);
        setLoad(false);
        return;
      }
      setTimeout(() => {
        setShowSend(true);
        setShowField(false);
      }, 2000);
      const response = await addOrder(
        item._id,
        nameValue,
        contactValue,
        classNameValue,
        noteValue ? noteValue : "",
        qtyValue,
      );
      const data = response?.data;
      if (data) {
        addOrders(data._id);
        if (userData?._id && data._id) {
          addUserOrder(userData._id, data._id);
          setLoad(false);
        } else {
          setLoad(false);
        }
      }
    } else {
      console.log("Something Wrong");
      setErrorText("Please fill all fields");
      setTimeout(() => {
        setErrorText(null);
      }, 2560);
      setLoad(false);
      return;
    }
  };

  const hitApi = () => {
    setAPICount((apiHit) => apiHit + 1);
  };

  const handleComment = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCommentValue(e.target.value);
  };

  const handlePostComment = async () => {
    if (commentValue && userData?._id && item) {
      setCommentValue("");
      if (inputRef.current) {
        inputRef.current.value = "";
        addComment(commentValue, userData._id, item).then(() => {
          hitApi();
          setLoadComment(true);
          setTimeout(() => {
            setLoadComment(false);
          }, 500);
        });
      }
    } else {
      return;
    }
  };

  return (
    <main className=" p-4 min-h-full">
      {!item && (
        <section className="p-2 flex flex-col gap-2 bg-transparent shadow-none! border-0! mb-16 animate-pulse">
          <div className=" flex justify-between items-center">
            <Link
              className={
                " p-0! m-0! w-fit flex gap-2 text-neutral-200 bg-neutral-200 rounded"
              }
              href={"/"}
            >
              <ChevronLeftCircleIcon className=" m-0" size={"20px"} />
              <span>Pre Order Item</span>
            </Link>
            <Button
              variant={"outline"}
              size={"lg"}
              onClick={() => handleFavorite()}
              disabled={favorited}
              className={" text-neutral-200 bg-neutral-200 rounded w-fit"}
            >
              <p>Favorite</p>
              <HeartIcon />
            </Button>
          </div>
          <img
            src="https://placehold.co/400?text=..."
            alt=""
            className=" aspect-video object-cover rounded-2xl col-span-2 mt-4"
          />
          <div className=" flex flex-col p-2 rounded-xl bg-neutral-50 border border-neutral-200">
            <p className=" text-xl font-medium text-neutral-200 bg-neutral-200 rounded w-fit">
              Kimpul
            </p>
            <p className=" text-neutral-200 bg-neutral-200 rounded w-fit mt-2">
              {formatCurrency(15000)}
            </p>
            <div className=" mt-4 text-neutral-200 bg-neutral-200 rounded w-fit">
              <p>Deskripsi</p>
              <p className=" capitalize text-neutral-200 text-xs">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vitae
                similique minima quae.
              </p>
            </div>
            <Link
              className={
                " flex p-2 items-center gap-2 mt-4 text-neutral-200 bg-neutral-200 rounded w-full"
              }
              href={"/"}
            >
              <Avatar className={" text-neutral-200! bg-neutral-200!"}>
                <AvatarFallback>CF</AvatarFallback>
              </Avatar>
              <div className=" flex flex-col justify-start">
                <p className=" text-sm ">XI - RPL</p>
                <p className=" text-xs font-light">081211005944</p>
              </div>
            </Link>
          </div>
        </section>
      )}
      {item && show && (
        <section className="p-2 flex flex-col gap-2 bg-transparent shadow-none! border-0! mb-16">
          <div className=" flex justify-between items-center">
            <Link className={" p-0! m-0! w-fit flex gap-2"} href={"/"}>
              <ChevronLeftCircleIcon className=" m-0" size={"20px"} />
              <span>Pre Order Item</span>
            </Link>
            <Button
              variant={"outline"}
              size={"lg"}
              onClick={() => handleFavorite()}
              disabled={favorited}
            >
              <p>Favorite</p>
              <HeartIcon
                color={favorited ? "red" : "black"}
                fill={favorited ? "red" : "transparent"}
              />
            </Button>
          </div>
          <img
            src={item.photo}
            alt=""
            className=" aspect-video object-cover rounded-2xl col-span-2 mt-4"
          />
          <div className=" flex flex-col p-2 rounded-xl bg-neutral-50 border border-neutral-200">
            <p className=" text-xl font-medium">{item.name}</p>
            <p>{formatCurrency(item.price)}</p>
            <div className=" mt-4">
              <p>Deskripsi</p>
              <p className=" capitalize text-neutral-600 text-xs">
                {item.description}
              </p>
            </div>
            <Link
              className={
                " flex bg-secondary p-2 rounded-lg items-center gap-2 mt-4"
              }
              href={"/"}
            >
              <Avatar>
                <AvatarFallback>
                  {handleAvatar(item.vendorId.name)}
                </AvatarFallback>
              </Avatar>
              <div className=" flex flex-col justify-start">
                <p className=" text-sm text-secondary-foreground">
                  {item.vendorId.name}
                </p>
                <p className=" text-xs font-light text-secondary-foreground">
                  +{item.vendorId.contact}
                </p>
              </div>
            </Link>
            <Field className=" flex flex-row justify-between w-full mt-4">
              <FieldLabel>Jumlah</FieldLabel>
              <Input
                type="number"
                min={1}
                max={16}
                placeholder="0"
                onChange={(e) => handleItemQty(e)}
              />
            </Field>
            <Field className=" mt-4">
              <FieldLabel>Catatan (opsional)</FieldLabel>
              <Textarea placeholder="" onChange={(e) => handleNote(e)} />
            </Field>
            <Button
              className={" mt-4"}
              variant={"default"}
              size={"xl"}
              onClick={() => handleNextButton()}
              disabled={load}
            >
              {!load && <p>Pre Order</p>}
              {load && <p>Loading ...</p>}
            </Button>
          </div>
          <div className=" flex flex-col p-2 rounded-xl bg-neutral-50 border border-neutral-200">
            <p className=" text-sm font-medium">Komentar</p>
            <div className=" flex flex-col gap-2 mt-2 max-h-[36dvh] overflow-scroll">
              {/* {!item.comments && Array.from({ length: 12 }).map((a, index) => {
                return (
                  <CommentSkeleton key={index} />
                )
              })} */}
              {item.comments && item.comments.length > 0 ? (
                item.comments
                  .sort(
                    (a, b) =>
                      (new Date(b.updatedAt!).getTime() || 0) -
                      (new Date(a.updatedAt!).getTime() || 0),
                  )
                  .map((comment, index) => (
                    <div
                      key={index}
                      className=" flex flex-col gap-1 bg-neutral-100 p-2 rounded-lg shadow-xs"
                    >
                      <div className=" flex justify-between items-center w-full">
                        <div className=" flex gap-2 items-center">
                          <Avatar>
                            <AvatarFallback>
                              {handleAvatarSingle(
                                comment.userId.name,
                              ).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div className=" flex flex-col">
                            <p className=" text-xs font-medium">
                              {comment.userId.name}
                            </p>
                            <p className=" text-muted-foreground font-light text-[10px]">
                              @{comment.userId.username}
                            </p>
                          </div>
                        </div>
                        {userData?._id === item.vendorId._id && (
                          <Button
                            variant={"outline"}
                            size={"xs"}
                            className=" text-xs"
                          >
                            Like As Vendor
                          </Button>
                        )}
                      </div>
                      <p className=" text-xs text-muted-foreground">
                        {comment.text}
                      </p>
                      <p className=" text-[8px] text-muted-foreground capitalize">
                        {diffForHuman(
                          new Date(
                            comment.createdAt ? comment.createdAt : new Date(),
                          ),
                        )}
                      </p>
                    </div>
                  ))
              ) : (
                <p className=" text-sm text-muted-foreground">
                  Belum ada komentar.
                </p>
              )}
            </div>
            <Field className=" mt-2">
              <ButtonGroup>
                <Input
                  disabled={!userData || loadComment}
                  placeholder="Add comment"
                  className=" text-xs"
                  onChange={(e) => handleComment(e)}
                  ref={inputRef}
                />
                <Button
                  variant={"default"}
                  disabled={!userData || loadComment}
                  className={" shadow"}
                  onClick={() => handlePostComment()}
                >
                  <SendIcon fill="#ffffff" className=" me-1" />
                </Button>
              </ButtonGroup>
            </Field>
          </div>
        </section>
      )}
      {item && showField && (
        <Orderpage
          item={item}
          className=""
          qty={qtyValue}
          load={load}
          funcClose={handleNextButton}
          noteValue={noteValue ? noteValue : "Tidak Ada Catatan"}
          funcName={handleName}
          funcClassName={handleClassName}
          funcContact={handleContact}
          funcSubmit={handleSubmitOrder}
        />
      )}
      {showSend && <OrderSend />}
      <CustomAlert
        className={`fixed bottom-4 ${errorText ? " right-4" : " -right-96"}`}
        variant={variantEnum.invalid}
      >
        <XCircleIcon />
        <AlertTitle className="">Failed to add item</AlertTitle>
        <AlertDescription>{errorText}</AlertDescription>
      </CustomAlert>
    </main>
  );
};

export default Page;
