import React from 'react'
import { Bell, BellRing, Contact } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const Navbar = () => {
  return (
    <header className='px-24 shadow'>
        {/* 
            1. Header
            2. Hero
            3. Map preview section
            4. Các hoạt động nổi bật
            5. Phần đánh giá / chia sẻ cảm nhận
            6. Footer
        */}
      {/* Top */}
      <div className='flex justify-between items-center'>
        <div className='flex items-center'>
          <div className="relative w-28 h-20">
            <Image
              src="/images/logo.jpg"
              alt="Image Logo"
              fill
              className="object-cover"
            />
          </div>
          <span className='text-red-500 text-xl font-semibold'>Local Volunteer</span>
        </div>
        <nav className='flex gap-6 items-center'>
          <Link href={"/"}>Trang chủ</Link>
          <Link href={"/"}>Hoạt động</Link>
          <Link href={"/"}>Tin tức</Link>
          <Link href={"/"}>Tổ chức</Link>
          <Link href={"/"}>Tình nguyện viện</Link>
          <Link href={"/"}>Giới thiệu</Link>
          <Link href={"/"}>Liên hệ</Link>
        </nav>
        <div className='flex items-center gap-4'>
          <div>
            {true 
              ? <Bell className='w-5 h-5' strokeWidth={1}/> 
              : <BellRing className='w-5 h-5' strokeWidth={1}/>}
            {/* Danh sách thông báo */}
          </div>
          {
            true 
            ? <div>
                <Link href={"/login"}>Đăng nhập</Link> | <Link href={"/register"}>Đăng ký</Link>
              </div>
            : <div>
                <div><Contact /> <span>Nguyễn Hữu Quân</span></div>
                {/* Drop down */}
              </div>
          }
        </div>
      </div>
    </header>
  )
}

export default Navbar
