"use client";

import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import Logo from "@/public/Logo";
import logoTemoo from "@/public/temooin.png";
import {
  BookSearchIcon,
  BoxIcon,
  HeartIcon,
  House,
  KeyRoundIcon,
  LayoutDashboardIcon,
  LoaderIcon,
  LogOutIcon,
  PlusSquareIcon,
  ReceiptTextIcon,
  SettingsIcon,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import VendorGroup from "./VendorGroup";
import { checkUser, UserInterface } from "@/app/lib/user";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { usePathname } from "next/navigation";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { logout } from "@/app/lib/auth";

const UserSidebar = () => {
  const [data, setData] = useState<UserInterface>();
  const [loadLogout, setLoadLogout] = useState<boolean>(false);

  const path = usePathname();

  useEffect(() => {
    const check = async () => {
      const response = await checkUser();
      const data = response;
      setData(data);
      console.log(data?.role);
    };
    check();
  }, []);

  const handleLogout = async () => {
    setLoadLogout(true);
    if (data?.role == "admin") {
      const res = await logout();
      if (res) {
        setLoadLogout(false);
        location.href = "/login";
      }
    } else if (data?.role == "user") {
      const res = await logout();
      if (res) {
        setLoadLogout(false);
        location.href = "/login";
      }
    } else if (data?.role == "vendor") {
      const res = await logout();
      location.href = "/login";
      if (res) {
        setLoadLogout(false);
      }
    }
  };

  return (
    <Sidebar collapsible="icon" className=" bg-neutral-100/64!">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem className=" max-h-fit flex justify-start items-center gap-4">
              {/* <Logo size={36} className='w-12 h-12' /> */}
              <img
                src={logoTemoo.src}
                alt=""
                className=" w-fit h-12 object-contain aspect-square"
              />
              <div className=" flex flex-col items-start justify-start">
                <span>TemooIn</span>
                <span className=" text-muted-foreground text-xs">
                  XI-RPL [nama_kelompok]
                </span>
              </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className=" gap-2">
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive={path == "/"}>
                <Link href={"/"} className=" flex gap-4 items-center w-full">
                  <House />
                  <span>Home</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          {!data && (
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive={path == "/login"}>
                  <Link
                    href={"/login"}
                    className=" flex gap-4 items-center w-full"
                  >
                    <KeyRoundIcon />
                    <span>Login</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          )}
          {data?.role?.toLowerCase() == "user" && (
            <>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive={path == "/orders"}>
                    <Link
                      href={"/orders"}
                      className=" flex gap-4 items-center w-full"
                    >
                      <ReceiptTextIcon />
                      <span>Orders</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive={path == "/favorites"}>
                    <Link
                      href={"/favorites"}
                      className=" flex gap-4 items-center w-full"
                    >
                      <HeartIcon />
                      <span>Favorites</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive={path == "/search"}>
                    <Link
                      href={"/search"}
                      className=" flex gap-4 items-center w-full"
                    >
                      <BookSearchIcon />
                      <span>Search</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </>
          )}
          {data?.role?.toLowerCase() !== "user" && (
            <>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive={path == "/search"}>
                    <Link
                      href={"/search"}
                      className=" flex gap-4 items-center w-full"
                    >
                      <BookSearchIcon />
                      <span>Search</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive={path == "/dashboard"}>
                    <Link
                      href={"/dashboard"}
                      className=" flex gap-4 items-center w-full">
                      <LayoutDashboardIcon />
                      <span>Dashboard</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </>
          )}
        </SidebarGroup>
        {data?.role?.toLowerCase() == "user" && <VendorGroup />}
        {data?.role?.toLowerCase() === "admin" && (
          <SidebarGroup className=" gap-2">
            <SidebarGroupLabel>Manage as Admin</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive={path == "/admin/items"}>
                  <Link
                    href={"/admin/items"}
                    className=" flex gap-4 items-center w-full"
                  >
                    <BoxIcon />
                    <span>Items</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive={path == "/items/add"}>
                  <Link
                    href={"/items/add"}
                    className=" flex gap-4 items-center w-full"
                  >
                    <PlusSquareIcon />
                    <span>Add Item</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={
                    path == "/admin/orders" || path == "/admin/orders/detail"
                  }
                >
                  <Link
                    href={"/admin/orders"}
                    className=" flex gap-4 items-center w-full"
                  >
                    <ReceiptTextIcon />
                    <span>Orders</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        )}
        {data?.role?.toLowerCase() === "vendor" && (
          <SidebarGroup className=" gap-2">
            <SidebarGroupLabel>Manage as Vendor</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive={path == "/vendor/items"}>
                  <Link
                    href={"/vendor/items"}
                    className=" flex gap-4 items-center w-full"
                  >
                    <BoxIcon />
                    <span>Items</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive={path == "/items/add"}>
                  <Link
                    href={"/items/add"}
                    className=" flex gap-4 items-center w-full"
                  >
                    <PlusSquareIcon />
                    <span>Add Item</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive={path == "/vendor/orders"}>
                  <Link
                    href={"/vendor/orders"}
                    className=" flex gap-4 items-center w-full"
                  >
                    <ReceiptTextIcon />
                    <span>Orders</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        )}
      </SidebarContent>
      <SidebarFooter className="flex items-start justify-start rounded-2xl!">
        <SidebarContent className=" w-full rounded-4xl">
          <Popover>
            {data && (
              <>
                <PopoverTrigger
                  className={` rounded-xl!`}
                  render={
                    <SidebarMenuButton
                      className="p-2 flex justify-start items-center gap-2 h-auto w-full bg-sidebar-accent/24"
                      variant={"default"}
                    >
                      <Avatar className="h-10 w-10 shrink-0">
                        <AvatarFallback>
                          {data?.username?.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col items-start min-w-0 flex-1 overflow-hidden">
                        <span className="text-sm font-medium capitalize truncate w-full text-left">
                          {data?.name}
                        </span>
                        <span className="text-xs font-light text-muted-foreground truncate w-full text-left">
                          @{data?.username}
                        </span>
                      </div>
                    </SidebarMenuButton>
                  }
                ></PopoverTrigger>
                <PopoverContent
                  align="start"
                  side="top"
                  sideOffset={8}
                  className="w-48 p-1.5 bg-neutral-100/64 backdrop-blur rounded-2xl border border-neutral-200/50 shadow-lg"
                >
                  <div className="flex flex-col gap-0.5">
                    <Button
                      variant="ghost"
                      size="lg"
                      className="w-full justify-start gap-2.5 rounded-xl font-normal text-neutral-700 hover:bg-neutral-200/60"
                      disabled
                    >
                      <SettingsIcon className="h-4 w-4 text-neutral-500" />
                      <span>Setting</span>
                    </Button>

                    <Button
                      variant="ghost"
                      size="lg"
                      className="w-full justify-start gap-2.5 rounded-xl font-normal text-red-600 hover:text-red-700 hover:bg-red-100/50"
                      onClick={() => handleLogout()}
                    >
                      {loadLogout && (
                        <>
                          <LoaderIcon className="h-4 w-4 animate-spin" />
                          <span>Loading</span>
                        </>
                      )}
                      {!loadLogout && (
                        <>
                          <LogOutIcon className="h-4 w-4" />
                          <span>Logout</span>
                        </>
                      )}
                    </Button>
                  </div>
                </PopoverContent>
              </>
            )}
          </Popover>
        </SidebarContent>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
};

export default UserSidebar;
