import React from 'react'

const Signup = () => {
  return (
     <div className='bg-[#181A2A] h-[calc(100vh-5rem)] items-center text-white flex justify-center'>
            <div className="mx-auto bg-[#476EAE] w-100 h-auto flex flex-col items-center rounded-2xl">
                <h2 className='font-bold text-2xl text-[#00ff40] pt-10 pb-2'>Signup</h2>
                <p>Welcome to Signup Page</p>
              <form action='' className='py-5 flex flex-col gap-5 justify-center items-center'>
                <input type="name" placeholder='Name' className='w-80 h-10 bg-white text-black rounded-2xl pl-3 focus:outline-none'/>
                <input type="username" placeholder='Username' className='w-80 h-10 bg-white text-black rounded-2xl pl-3 focus:outline-none'/>
                <input type="email" placeholder='Email' className='w-80 h-10 bg-white text-black rounded-2xl pl-3 focus:outline-none'/>
                <input type="password" placeholder='Password' className='w-80 h-10  bg-white text-black rounded-2xl pl-3 focus:outline-none' />
                <button type='submit' className='bg-green-600 w-20 h-10 rounded-2xl cursor-pointer hover:bg-green-500 mb-4 '> Signup </button>
              </form>
            </div>

        </div>
  )
}

export default Signup