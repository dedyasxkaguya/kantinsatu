"use client";

import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { ItemInterface } from "../lib/items";
import { searchVendorFull, VendorInterface } from "../lib/vendor";
import { FilterIcon, MapPin, SearchIcon } from "lucide-react";
import { formatDayAndmonthShort } from "../lib/time";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import VendorCarousel from "../components/ui/VendorCarousel";
import ItemCardSkeleton from "../components/skeleton/ItemCardSkeleton";
import ItemCard from "../components/ui/ItemCard";
import { getUserFavorites, UserFavoriteInterface } from "../lib/favorite";

const Page = () => {
  const [data, setData] = useState<VendorInterface>();
  const [dataMakanan, setDataMakanan] = useState<ItemInterface[]>();
  const [dataMinuman, setDataMinuman] = useState<ItemInterface[]>();
  const [dataSnack, setDataSnack] = useState<ItemInterface[]>();
  const [dataLainnya, setDataLainnya] = useState<ItemInterface[]>();
  const [favData, setFavData] = useState<UserFavoriteInterface[]>();
  const [selectedItem, setSelectedItem] = useState<ItemInterface | null>();
  const [showItem, setShowItem] = useState<boolean>(false);

  const params = useParams();
  const { id } = params;

  useEffect(() => {
    const getData = async () => {
      if (id) {
        const res = await searchVendorFull(id.toString());
        setData(res);
        if (res) {
          const makananArray = res?.items?.filter(
            (a) => a.type.toLowerCase() == "makanan",
          );
          const minumanArray = res?.items?.filter(
            (a) => a.type.toLowerCase() == "minuman",
          );
          const snackArray = res?.items?.filter(
            (a) => a.type.toLowerCase() == "snack",
          );
          const lainnyaArray = res?.items?.filter(
            (a) => a.type.toLowerCase() == "lainnya",
          );

          setDataMakanan(makananArray);
          setDataMinuman(minumanArray);
          setDataSnack(snackArray);
          setDataLainnya(lainnyaArray);
          const resFav = await getUserFavorites();
          if (resFav) {
            setFavData(resFav.data);
          }
        }
      }
    };
    getData();
  }, []);

  const handleShowItem = (a: ItemInterface) => {
    setSelectedItem(a);
    setShowItem(true);
  };

  return (
    <main className=" p-4 flex flex-col gap-8">
      <section className=" flex gap-2 justify-between items-center">
        <div className=" flex gap-2 items-center">
          <div
            className={
              " h-12 w-12 rounded-full bg-neutral-200 flex justify-center items-center"
            }
          >
            <MapPin size={"24px"} />
          </div>
          <div className=" flex flex-col">
            <p className=" font-light text-xs">{data?.uniqueId}</p>
            <p className=" font-medium text-sm">{data?.name}, SMKN 1 Jakarta</p>
          </div>
        </div>
        <p>{formatDayAndmonthShort(new Date())}</p>
      </section>
      <section>
        <div className=" flex! flex-row gap-0 items-center justify-center">
          <Button
            variant="outline"
            size="xl"
            className="rounded-s-2xl rounded-e-none w-fit border-e-0"
          >
            <SearchIcon />
          </Button>
          <Input
            placeholder=""
            className="rounded-none h-11 border-e-0 border-s-0 focus:outline-0 active:outline-0"
          />
          <Button
            variant="outline"
            size="xl"
            className="rounded-e-2xl rounded-s-none w-fit border-s-0"
          >
            <FilterIcon />
          </Button>
        </div>
      </section>
      {dataMakanan && dataMinuman && dataSnack && dataLainnya && (
        <section>
          <VendorCarousel
            makananArray={dataMakanan}
            minumanArray={dataMinuman}
            snackArray={dataSnack}
            lainnyaArray={dataLainnya}
          />
        </section>
      )}
      {dataMakanan && !favData && (
        <section className="">
          <p className="">List Makanan {data?.name}</p>
          <div className="flex flex-nowrap justify-start items-center gap-2 overflow-x-scroll p-2 max-w-[90dvw]">
            {dataMakanan.map((a, index) => {
              return (
                <div key={index} className="shrink-0 max-w-[40dvw]">
                  <ItemCard data={a} func={handleShowItem} />
                </div>
              );
            })}
          </div>
        </section>
      )}
      {dataMakanan && favData && (
        <section className="">
          <p className="">List Makanan {data?.name}</p>
          <div className="flex flex-nowrap justify-start items-center gap-2 overflow-x-scroll p-2 max-w-[90dvw]">
            {dataMakanan.map((a, index) => {
              return (
                <div key={index} className="shrink-0 max-w-[40dvw]">
                  <ItemCard data={a} func={handleShowItem} favData={favData} />
                </div>
              );
            })}
          </div>
        </section>
      )}
      {dataMinuman && !favData && (
        <section className="">
          <p className="">List Minuman {data?.name}</p>
          <div className="flex flex-nowrap justify-start items-center gap-2 overflow-x-scroll p-2 max-w-[90dvw]">
            {dataMinuman.map((a, index) => {
              return (
                <div key={index} className="shrink-0 max-w-[40dvw]">
                  <ItemCard data={a} func={handleShowItem} />
                </div>
              );
            })}
          </div>
        </section>
      )}
      {dataMinuman && favData && (
        <section className="">
          <p className="">List Minuman {data?.name}</p>
          <div className="flex flex-nowrap justify-start items-center gap-2 overflow-x-scroll p-2 max-w-[90dvw]">
            {dataMinuman.map((a, index) => {
              return (
                <div key={index} className="shrink-0 max-w-[40dvw]">
                  <ItemCard data={a} func={handleShowItem} favData={favData} />
                </div>
              );
            })}
          </div>
        </section>
      )}
      {dataSnack && !favData &&(
        <section className="">
          <p className="">List Snack {data?.name}</p>
          <div className="flex flex-nowrap justify-start items-center gap-2 overflow-x-scroll p-2 max-w-[90dvw]">
            {dataSnack.map((a, index) => {
              return (
                <div key={index} className="shrink-0 max-w-[40dvw]">
                  <ItemCard data={a} func={handleShowItem} />
                </div>
              );
            })}
          </div>
        </section>
      )}
      {dataSnack && favData &&(
        <section className="">
          <p className="">List Snack {data?.name}</p>
          <div className="flex flex-nowrap justify-start items-center gap-2 overflow-x-scroll p-2 max-w-[90dvw]">
            {dataSnack.map((a, index) => {
              return (
                <div key={index} className="shrink-0 max-w-[40dvw]">
                  <ItemCard data={a} func={handleShowItem} favData={favData} />
                </div>
              );
            })}
          </div>
        </section>
      )}
      {dataLainnya && !favData && (
        <section className="">
          <p className="">List Item Lainnya {data?.name}</p>
          <div className="flex flex-nowrap justify-start items-center gap-2 overflow-x-scroll p-2 max-w-[90dvw]">
            {dataLainnya.map((a, index) => {
              return (
                <div key={index} className="shrink-0 max-w-[40dvw]">
                  <ItemCard data={a} func={handleShowItem} />
                </div>
              );
            })}
          </div>
        </section>
      )}
      {dataLainnya && favData && (
        <section className="">
          <p className="">List Item Lainnya {data?.name}</p>
          <div className="flex flex-nowrap justify-start items-center gap-2 overflow-x-scroll p-2 max-w-[90dvw]">
            {dataLainnya.map((a, index) => {
              return (
                <div key={index} className="shrink-0 max-w-[40dvw]">
                  <ItemCard data={a} func={handleShowItem} />
                </div>
              );
            })}
          </div>
        </section>
      )}
      <section className="grid grid-cols-2 gap-4 max-w-dvw -m-4 p-4">
        {!data &&
          Array.from({ length: 12 }).map((a, index) => {
            return <ItemCardSkeleton key={index} />;
          })}

        {data &&
          data.items?.map((a, index) => {
            return (
              <ItemCard
                key={index}
                func={handleShowItem}
                data={a}
                className=""
                favData={favData}
              />
            );
          })}
      </section>
    </main>
  );
};

export default Page;
