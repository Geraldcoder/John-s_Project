import { useState } from 'react'
import { navItems, listItems } from '../../utils/files'
import logo from '../assets/stock-photo-icon.png'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav>
      <div className='relative flex justify-between p-4'>
        <img src={logo} alt='Logo' className='w-20' />
        <div className='flex gap-4 text-gray-600 text-[1.3rem]'>
          <i className='fa-solid fa-user'></i>
          <i
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className='fa-solid fa-bars'
          ></i>
        </div>
        {isMenuOpen && (
          <div className='z-50 absolute bg-white top-12 right-2 p-2 shadow-sm rounded-lg'>
            <ul className='md:flex'>
              {navItems.map((item) => {
                const { id, title, icon, subItems } = item
                return (
                  <li key={id} className='px-8 text-gray-600'>
                    <div className='flex gap-3'>
                      <p className='mt-0.5'>{icon}</p>
                      <p className='font-medium'>{title}</p>
                      <p className='md:hidden block text-right'>
                        <i className='fa-solid fa-angle-down'></i>
                      </p>
                    </div>

                    <ul className='hidden md:flex flex-col'>
                      {subItems.map((sub) => {
                        const { subId, subTitle } = sub
                        return (
                          <li key={subId}>
                            <p className='mt-2 text-sm'>{subTitle}</p>
                          </li>
                        )
                      })}
                    </ul>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </div>
      <div className='px-4 relative'>
        <form action='w-full' className='bg-gray-100 p-2 rounded-full'>
          <i className='fa-solid fa-magnifying-glass absolute left-7 top-3.5 mr-4'></i>
          <input
            type='text'
            placeholder='search anything...'
            className='w-full focus:outline-none'
          />
        </form>
      </div>
      <div className='flex gap-6 p-4 border-b border-gray-100 cursor-pointer whitespace-nowrap no-x-scroll'>
        {listItems.map((list) => {
          const { id, title } = list
          return (
            <p className='text-[0.9rem] font-medium text-gray-600' key={id}>
              {title}
            </p>
          )
        })}
      </div>
      {/* <div className=''>
        <p>
          <i className='fa-solid fa-photo-film'></i> Photos 6.7K
        </p>
        <p>
          <i className='fa-solid fa-pen-nib'></i> Illustrations
        </p>
        <p>More</p>
      </div> */}
    </nav>
  )
}

export default Navbar
