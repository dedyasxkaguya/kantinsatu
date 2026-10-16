import { formatCurrency } from "@/app/lib/currency";
import { handleStorePath } from "@/app/lib/external";
import { UserFavoriteInterface } from "@/app/lib/favorite";
import { addFavorite, checkFavoriteItem, ItemInterface } from "@/app/lib/items";
import { diffForHuman } from "@/app/lib/time";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { HeartIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

interface ItemCardInterface {
  data: ItemInterface;
  favData?: UserFavoriteInterface[];
  func: (a: ItemInterface) => void;
  className?: string;
}

const ItemCard = ({ data, func, className, favData }: ItemCardInterface) => {
  const [favorited, setFavorited] = useState<boolean>(false);
  const path = usePathname()

  const handleImageClick = (id: string) => {
    handleStorePath(path)
    console.log(path)
    window.location.href = `/item/${id}`;
  };

  useEffect(() => {
    const check = async () => {
      if (favData) {
        setFavorited(await checkFavoriteItem(data._id, favData));
        console.log(await checkFavoriteItem(data._id, favData));
      }
    };
    check();
  }, []);

  const handleFavorite = async () => {
    if (data) {
      setFavorited(true);
      const res = await addFavorite(data._id);
      if (res) {
        setFavorited(true);
      }
      // setFavorited(await checkFavoriteItem(data._id))
    }
  };

  return (
    <Card className={cn(" overflow-hidden py-0 rounded-2xl gap-0!", className)}>
      <section className=" rounded-t-2xl overflow-hidden relative">
        <Button
          className={
            " p-0 m-0 gap-0 overflow-hidden w-full h-full object-cover rounded-none border-none"
          }
          onClick={() => handleImageClick(data._id)}
          variant={"custom"}
        >
          <img
            src={
              data.photo
                ? data.photo
                : "https://images.unsplash.com/photo-1786125800918-a4ebc6c39ce4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3fHx8ZW58MHx8fHx8"
            }
            alt=""
            className=" aspect-video w-full h-full object-cover bg-neutral-400 transition-all duration-300 hover:scale-105"
          />
        </Button>
        <div className=" absolute bg-neutral-800/48 text-neutral-100 p-1 px-3 rounded-full top-2 left-2 z-10 w-fit text-xs backdrop-blur-sm shadow backdrop-brightness-105">
          {data.vendorId.name.slice(0,8)}{data.vendorId.name.length >= 9 ? "..." : ""}
        </div>
        <Button
          className=" absolute bg-neutral-800/48 text-neutral-100 p-1 px-3 rounded-full top-2 right-2 z-10 w-fit text-xs backdrop-blur-sm shadow backdrop-brightness-105 border-0! hover:opacity-80! disabled:bg-neutral-100/80 disabled:backdrop-blur-lg! disabled:opacity-100!"
          size={"icon-xs"}
          disabled={favorited || !favData}
          variant={"custom"}
          onClick={() => handleFavorite()}
        >
          <HeartIcon
            fill={favorited ? "red" : "transparent"}
            color={favorited ? "red" : "white"}
          />
        </Button>
      </section>
      <Link
        className={" h-fit w-full flex flex-col items-start p-2"}
        onClick={() => func(data)}
        href={`/item/${data._id}`}
      >
        <CardContent className=" p-0! py-2! m-0! text-left">
          <p className="m-0 whitespace-nowrap w-full overflow-hidden text-ellipsis">
            {data.name}
          </p>
          <p className=" text-xs text-neutral-600">
            <span>{formatCurrency(data.price)}</span>
            <span className=" mx-1 text-[8px]">- {data.type}</span>
          </p>
          <span className=" text-neutral-400 text-[8px]">
            {diffForHuman(new Date(data.updatedAt))}
          </span>
        </CardContent>
      </Link>
    </Card>
  );
};

export default ItemCard;
