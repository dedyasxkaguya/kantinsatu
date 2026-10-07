"use client";

import React, { useEffect, useState } from "react";
import { fetchFavoriteItems, ItemInterface } from "../lib/items";
import ItemCard from "../components/ui/ItemCard";
import ItemCardSkeleton from "../components/skeleton/ItemCardSkeleton";
import { getUserFavorites, UserFavoriteInterface } from "../lib/favorite";
import Link from "next/link";
import { ChevronLeftCircleIcon, HeartIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const Page = () => {
  const [data, setData] = useState<UserFavoriteInterface[]>();
  const [favData, setFavData] = useState<UserFavoriteInterface[]>();
  const [selectedItem, setSelectedItem] = useState<ItemInterface>();
  const [showItem, setShowItem] = useState<boolean>();

  useEffect(() => {
    const getData = async () => {
      const res = await fetchFavoriteItems();
      setData(await res);
      console.log(res);
      const resFav = await getUserFavorites();
      if (resFav) {
        setFavData(resFav.data);
      }
    };
    getData();
  }, []);

  const handleShowItem = (a: ItemInterface) => {
    setSelectedItem(a);
    setShowItem(true);
  };

  return (
    <main className=" p-4">
      <div className=" flex justify-between items-center mb-4">
        <Link className={" p-0! m-0! w-fit flex gap-2"} href={"/"}>
          <ChevronLeftCircleIcon className=" m-0" size={"20px"} />
        </Link>
        <Button variant={"outline"} size={"lg"} className={" w-fit"} disabled>
          <p>List Item Favorite</p>
          <HeartIcon />
        </Button>
      </div>
      <section className=" grid grid-cols-2 gap-2">
        {!data &&
          Array.from({ length: 12 }).map((a, index) => {
            return <ItemCardSkeleton key={index} />;
          })}
        {!favData &&data &&
          data
            .sort((a, b) => {
              return (
                new Date(b.updatedAt).getTime() -
                new Date(a.updatedAt).getTime()
              );
            })
            .map((a, index) => {
              return (
                <ItemCard
                  key={index}
                  data={a.itemId}
                  func={handleShowItem}
                />
              );
            })}
        {favData && data &&
          data
            .sort((a, b) => {
              return (
                new Date(b.updatedAt).getTime() -
                new Date(a.updatedAt).getTime()
              );
            })
            .map((a, index) => {
              return (
                <ItemCard
                  key={index}
                  data={a.itemId}
                  func={handleShowItem}
                  favData={favData}
                />
              );
            })}
        {data && data.length < 1 && (
          <div className=" col-span-2 text-muted-foreground">
            Belum ada item yang ditambahkan
          </div>
        )}
      </section>
    </main>
  );
};

export default Page;
