import React from 'react'

const Navbar = () => {
    return (
        <div className="text-white bg-[#181A2A]">

            <div className="max-w-6xl mx-auto flex justify-between items-center h-20 px-4">     
                <div className="cursor-pointer font-bold text-xl">
                    Logo
                </div>  
                <ul className="hidden md:flex gap-6">
                    <li className="cursor-pointer hover:text-gray-300">Home</li>
                    <li className="cursor-pointer hover:text-gray-300">About</li>
                    <li className="cursor-pointer hover:text-gray-300">Contact</li>
                </ul>


                   
                    <div className="cursor-pointer bg-blue-600 px-4 py-1 rounded-full hover:bg-blue-700">
                        Login / Signup
                    </div>
                
            </div>
            
        </div>
    )
}

export default Navbar