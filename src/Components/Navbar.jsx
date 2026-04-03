import React, { useState } from 'react'
import { IoIosMenu } from "react-icons/io";
import { IoClose } from "react-icons/io5";

const Navbar = () => {
    const [openMenu,setOpenMenu] = useState(false);
    const [showMenu,setShowMenu] = useState(true);
  return (
    <div className='flex flex-wrap justify-between text-white px-10 pt-6 md:items-center md:px-20'>
        <span className='text-xl font-bold items-center tracking-wide mb-4'>PORTFOLIO</span>
        <ul className={`${openMenu ? 'block' : 'hidden'} items-center mx-24 mb-4 py-2 px-4 font-semibold bg-black   rounded-xl bg-opacity-30 
        md:border-none md:bg-transparent md:flex gap-6 md:mx-0 md:static`}>
            <a href="#About"><li className='text-md transition-all duration-300 p-1 md:p-0'>About</li></a>
            <a href="#Learn"><li className='text-md transition-all duration-300 p-1 md:p-0'>Learn</li></a>
            <a href="#Projects"><li className='text-md transition-all duration-300 p-1 md:p-0'>Projects</li></a>
            <a href="#Contact"><li className='text-md transition-all duration-300 p-1 md:p-0'>Contact</li></a>
        </ul>
        {
            showMenu ?(
        <IoIosMenu size={30} className='md:hidden absolute right-15 top-6 transition-all duration-300'
        onClick={()=>{
        setOpenMenu(!openMenu);
        setShowMenu(!showMenu);}}
        />)
        :(<IoClose size={30} className='md:hidden absolute right-15 top-6 transition-all duration-300'
            onClick={()=>{
        setOpenMenu(!openMenu);
        setShowMenu(!showMenu);}}
         />)
        }

      
    </div>
  )
}

export default Navbar;
