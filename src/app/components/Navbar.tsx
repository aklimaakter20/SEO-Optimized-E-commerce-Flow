"use client"
import Link from "next/link";
import { usePathname } from 'next/navigation';
import React from "react";
import { IoMenuSharp } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu";


const Navbar = () => {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const toggleMenu = ()=>{
        setIsMenuOpen(!isMenuOpen)
    }
  return (

    <header className="py-4 shadow-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="text-xl font-bold">
          <Link href="/" className="hover:text-green-500">
            e-commerce-app
          </Link>
        </div>
        {/* desktop-menu */}

        <NavigationMenu className="hidden sm:flex">
          <NavigationMenuList>
            <NavigationMenuItem className="flex items-center space-x-8">
              <NavigationMenuLink href="/news" className={`${pathname === '/news' ? 'text-green-500 font-semibold': ''}hover:text-green-500 transition-all duration-300`}>
                Home
              </NavigationMenuLink>

              <NavigationMenuLink
                href="/services"
                className={`${pathname === '/services' ? 'text-green-500 font-semibold': ''}hover:text-green-500 transition-all duration-300`}
              >
                Products
              </NavigationMenuLink>

              <NavigationMenuLink
                href="/about"
                className={`${pathname === '/about' ? 'text-green-500 font-semibold': ''}hover:text-green-500 transition-all duration-300`}
              >
                Abut-us
              </NavigationMenuLink>
              <NavigationMenuLink
                href="/contact "
                className={`${pathname === '/contact' ? 'text-green-500 font-semibold': ''}hover:text-green-500 transition-all duration-300`}
              >
                Contact
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* cart and login button */}
        <div className="hidden sm:flex items-center space-x-4">
          <div className="flex items-center space-x-6">
         
            <FaShoppingCart  className="hover:text-green-500 transition-all duration-300 cursor-pointer"/>

            <FaUser  className="hover:text-green-500 transition-all duration-300 cursor-pointer"/>

          </div>
        </div>

        {/* for mobile menu */}

        <div className="sm:hidden">
            <Button onClick= {toggleMenu} variant="outline">
            {
                isMenuOpen ? <IoMdClose size={24}/> : <IoMenuSharp size={24}/>

            }
            </Button>
        

        </div>
      </nav>
      {isMenuOpen && (
  <div className="sm:hidden px-8 pt-8 pb-2 space-y-4 bg-gray-900 text-white shadow-md">
    <Link
      href="/news"
      className={`block text-base font-medium ${
        pathname === "/news" ? "text-green-500 font-semibold" : ""
      } `}
    >
      News
    </Link>
    <Link
      href="/services"
      className={`block text-base font-medium ${
        pathname === "/services" ? "text-green-500 font-semibold" : ""
      } `}
    >
      Services
    </Link>
    <Link
      href="/about"
      className={`block text-base font-medium ${
        pathname === "/about" ? "text-green-500 font-semibold" : ""
      } `}
    >
      About
    </Link>
    <Link
      href="/contact"
      className={`block text-base font-medium ${
        pathname === "/contact" ? "text-green-500 font-semibold" : ""
      } `}
    >
      Contact
    </Link>

    {/* Optional: Csart & Login button */}
    {/* <div className="flex items-center mt-4 space-x-3">
      
      <Button variant="default">Login</Button>
    </div> */}
  </div>
)}

    </header>
  );
};

export default Navbar;
