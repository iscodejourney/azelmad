import { useState } from 'react'
import { BiMenu, BiStar } from 'react-icons/bi'
import { BsX } from 'react-icons/bs'
import { GrGroup } from 'react-icons/gr'

const Header = () => {
  const [menuState, setMenuState] = useState(false)
  return (
    
    <div className='bg-pure-black text-pure-white'>
        <div className='container mx-auto px-4 md:px-6 py-3 min-h-20 flex items-center justify-center w-full '>
      <div className='flex justify-between items-center w-full'>
        <div>
          <a href={"#home"}>
          <h1 className='text-xl hover:text-pure-white  px-3 py-2 text-slate-300 font-bold '>A.<span className='text-subtle-blue'>DEV</span></h1>
          </a>
        </div>
        <div className='hidden lg:block'>
          <ul className='flex items-center gap-4'>
            <li>
              <a href={"#home"}  className='text-sm hover:text-pure-white  px-3 py-2 text-slate-300 hover:underline'>Home</a>
            </li>
            
            <li>
              <a href={"#about"} className='text-sm hover:text-pure-white  px-3 py-2 text-slate-300 hover:underline'>About me</a>
            </li>
            
            <li>
              <a href={"#skills"} className='text-sm hover:text-pure-white  px-3 py-2 text-slate-300 hover:underline'>My Skills</a>
            </li>
            
            <li>
              <a href={"#projects"} className='text-sm hover:text-pure-white  px-3 py-2 text-slate-300 hover:underline'>My projects</a>
            </li>
            
            <li>
              <a href={"#contact"} className='text-sm hover:text-pure-white  px-3 py-2 text-slate-300 hover:underline'>Contact me</a>
            </li>
          </ul>
        </div>
        <div className={`flex lg:hidden w-full h-screen fixed top-0 left-0 bg-pure-black  transition-transform duration-500 ease-in-out ${menuState ? 'translate-x-0' : 'translate-x-full'} z-50`}>
          <ul className='flex items-center justify-center flex-col gap-6 w-full h-full'>
            <li>
              <button onClick={() => { setMenuState(false) }} className='text-3xl font-medium text-dark px-3 py-2 hover:text-subtle-blue hover:underline cursor-pointer absolute top-10 right-10'><BsX /></button>
            </li>
            <li>
              <a href={"#home"} onClick={()=>{setMenuState(false)}} className='text-3xl text-gray-400 hover:text-white font-light tracking-wider uppercase transition-colors duration-300'>Home</a>
            </li>
            
            <li>
              <a href={"#about"} onClick={()=>{setMenuState(false)}} className='text-3xl text-gray-400 hover:text-white font-light tracking-wider uppercase transition-colors duration-300'>About me</a>
            </li>
            
            <li>
              <a href={"#skills"} onClick={()=>{setMenuState(false)}} className='text-3xl text-gray-400 hover:text-white font-light tracking-wider uppercase transition-colors duration-300'>My Skills</a>
            </li>
            
            <li>
              <a href={"#projects"} onClick={()=>{setMenuState(false)}} className='text-3xl text-gray-400 hover:text-white font-light tracking-wider uppercase transition-colors duration-300'>My projects</a>
            </li>
            
            <li>
              <a href={"#contact"} onClick={()=>{setMenuState(false)}} className='text-3xl text-gray-400 hover:text-white font-light tracking-wider uppercase transition-colors duration-300'>Contact me</a>
            </li>
          </ul>
        </div>
        <div className='flex items-center gap-1'>
          <button className='text-3xl font-medium hover:text-pure-white  px-3 py-2 text-slate-300 hover:underline cursor-pointer lg:hidden' onClick={() => { setMenuState(true) }}>
            <BiMenu />
          </button>
          <button className='text-xl font-medium hover:text-pure-white  px-3 py-2 text-slate-300 hover:underline cursor-pointer'>
            <a href={"elite-devs.netlify.app"}>
              <GrGroup />
            </a>
          </button>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Header
