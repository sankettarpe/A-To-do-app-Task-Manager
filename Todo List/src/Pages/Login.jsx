import React from 'react'
import { FaUser } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { NavLink } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';



const Login = () => {

  const navigate = useNavigate();

    const handleLogin = (e) => {
      e.preventDefault()
      
      navigate('/todos')
    }

    return (
        <div className="container align-middle border bg-slate-300 w-1/4 mx-130 py-10 my-30 h-93 rounded-2xl">
            <h2 className='font-bold text-xl underline text-center py-5'>User Login</h2>
            <div className="username mx-5 my-5 flex gap-3">
                <input className='bg-white py-2 px-5 rounded-2xl' type="text" name="" id="Username" placeholder='Username' required />
                <span className='text-2xl'><FaUser /></span>
            </div>
            <div className="password mx-5 my-5 flex gap-3">
                <input className='bg-white  py-2 px-5 rounded-2xl' type="password" placeholder='Password' name="" id="Password" required />
                <span className='text-2xl'><RiLockPasswordFill /></span>
            </div>
            <button onClick={ handleLogin } className='w-1/2 mx-18 my-5 px-3 py-2 bg-blue-300 rounded-2xl cursor-pointer hover:bg-blue-500'>Login</button>



        </div>
    )
}

export default Login