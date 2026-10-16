'use client'
import { useEffect, useState } from 'react'
import HomeCarousel from './components/ui/HomeCarousel'
import HomeCatalog from './components/ui/HomeCatalog'
import { checkUser, UserInterface } from './lib/user'
import UserLoginAlert, { variantEnum } from './components/ui/UserLoginAlert'

const Page = () => {
  const [data, setData] = useState<UserInterface>()
  const [isLoad, setLoad] = useState<boolean>(false)
  useEffect(() => {
    const check = async () => {
      const response = await checkUser()
      const data = response
      setData(data)
      setTimeout(() => {
        setLoad(true)
      }, 512);
      setTimeout(() => {
        setLoad(false)
      }, 2048);
    }
    check()
  }, [])
  return (
    <>
      {/* <Navbar /> */}
      <main>
        <HomeCarousel />
        <HomeCatalog />
      </main>
      {data && (
        <UserLoginAlert className={`fixed bottom-4 transition-all duration-500 ${isLoad ? " right-6" : " -right-96"}`}
          variant={variantEnum.success} data={data} />
      )}
    </>
  )
}

export default Page