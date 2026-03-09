import React from 'react'
import { FaTasks } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

export const Navbar = () => {

  const navigate = useNavigate();

  const gotoHome = (e)=>{
      e.preventDefault();
      
      navigate('/')
  }
  return (
    <nav className='flex justify-between bg-purple-700 text-white py-5'>
        <div className='logo mx-15 text-xl flex gap-3'>
            <div className='text-xl my-1'><FaTasks /></div>
            <div className='font-bold text-xl'>i-Tasks</div>
        </div>
        <ul className='flex gap-5 mx-15'>
            <li onClick={gotoHome} className='cursor-pointer hover:font-bold hover:underline transition-all'>Home</li>
            <li className='cursor-pointer hover:font-bold hover:underline transition-all'>Your Tasks</li>
        </ul>
    </nav>
  )
}
