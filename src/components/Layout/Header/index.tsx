"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useContext, useEffect, useRef, useState } from "react"
import { headerData } from "../Header/Navigation/menuData"
import Logo from "./Logo"
import HeaderLink from "../Header/Navigation/HeaderLink"
import MobileHeaderLink from "../Header/Navigation/MobileHeaderLink"
import { useTheme } from "next-themes"
import { Icon } from "@iconify/react"
import { SuccessfullLogin } from "@/components/Auth/AuthDialog/SuccessfulLogin"
import { FailedLogin } from "@/components/Auth/AuthDialog/FailedLogin"
import { UserRegistered } from "@/components/Auth/AuthDialog/UserRegistered"
import AuthDialogContext from "@/app/context/AuthDialogContext"

const Header: React.FC = () => {
  const pathUrl = usePathname()
  const { theme, setTheme } = useTheme()

  const [navbarOpen, setNavbarOpen] = useState(false)
  const [sticky, setSticky] = useState(false)

  const mobileMenuRef = useRef<HTMLDivElement>(null)

  const handleScroll = () => {
    setSticky(window.scrollY > 60)
  }

  useEffect(() => {
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const authDialog = useContext(AuthDialogContext)

  return (
    <>
      <header
        className={`
          fixed top-0 w-full z-50
          transition-all duration-500 ease-in-out
          backdrop-blur-xl
          ${
            sticky
              ? "bg-white/80 dark:bg-black/70 shadow-[0_8px_30px_rgba(0,0,0,0.08)] border-b border-gradient"
              : "bg-transparent border-b border-transparent"
          }
        `}
      >
        <div
          className={`
            container mx-auto max-w-6xl
            flex items-center justify-between
            transition-all duration-500
            ${sticky ? "h-20" : "h-24"}
          `}
        >
          <Logo />

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {headerData.map((item, index) => (
              <HeaderLink key={index} item={item} />
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4">

            {/* Theme Toggle */}
            <button
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="h-9 w-9 flex items-center justify-center rounded-full transition-all duration-300 hover:bg-orange-100 dark:hover:bg-white/10"
            >
              <Icon icon="ph:sun-bold" className="hidden dark:block text-white text-lg" />
              <Icon icon="ph:moon-bold" className="dark:hidden text-gray-700 text-lg" />
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setNavbarOpen(!navbarOpen)}
              className="lg:hidden relative w-8 h-8 flex flex-col justify-center items-center group"
              aria-label="Toggle menu"
            >
              <span
                className={`block h-[2px] w-6 bg-current transition-all duration-300 ${
                  navbarOpen ? "rotate-45 translate-y-[6px]" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-6 bg-current my-1 transition-all duration-300 ${
                  navbarOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-6 bg-current transition-all duration-300 ${
                  navbarOpen ? "-rotate-45 -translate-y-[6px]" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Overlay */}
      {navbarOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          onClick={() => setNavbarOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        ref={mobileMenuRef}
        className={`
          fixed top-0 right-0 h-full w-[85%] max-w-xs
          bg-white dark:bg-[#0F172A]
          shadow-2xl
          transform transition-transform duration-500 ease-in-out
          ${navbarOpen ? "translate-x-0" : "translate-x-full"}
          z-50
        `}
      >
        <div className="flex items-center justify-between p-5 border-b border-gray-200 dark:border-white/10">
          <h2 className="text-lg font-semibold">Menu</h2>
          <button onClick={() => setNavbarOpen(false)}>
            <Icon icon="ph:x-bold" className="text-xl" />
          </button>
        </div>

        <nav className="flex flex-col gap-4 p-6">
          {headerData.map((item, index) => (
            <MobileHeaderLink key={index} item={item} />
          ))}
        </nav>
      </div>

      {/* Alerts */}
      <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 ${
        authDialog?.isSuccessDialogOpen ? "block" : "hidden"
      }`}>
        <SuccessfullLogin />
      </div>

      <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 ${
        authDialog?.isFailedDialogOpen ? "block" : "hidden"
      }`}>
        <FailedLogin />
      </div>

      <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 ${
        authDialog?.isUserRegistered ? "block" : "hidden"
      }`}>
        <UserRegistered />
      </div>
    </>
  )
}

export default Header