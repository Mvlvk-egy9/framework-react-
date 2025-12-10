import React from 'react'
import { NavLink } from 'react-router-dom'
export default function NavBar() {
  return <>
  <nav className='navbar navbar-expand-lg bg-nav position-fixed top-0 start-0 end-0 p-4 z-9999999'>
    <div className="container-fluid">  
      <NavLink className='text-uppercase text-nav' to='/' style={({ isActive }) => ({ 
    backgroundColor: isActive ? 'transparent' : 'transparent',color: 'white',padding: '0',borderRadius: '0',border:'none'})}>start framework</NavLink>
           <button className='navbar-toggler' type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className='navbar-toggler-icon'></span>
    </button>
         <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul  className=' list-unstyled d-flex gap-5 mb-0 pb-0 fs-5 ms-auto'>
            <li className=' text-decoration-none'>
              <NavLink  to="about"  className='text-white text-uppercase text-list'>About</NavLink>
            </li>
            <li className=' text-decoration-none'>
              <NavLink to="portfolio" className='text-white text-uppercase text-list'>Portfolio</NavLink>
            </li>
            <li className=' text-decoration-none'>
              <NavLink to="contact" className='text-white text-uppercase text-list'>Contact</NavLink>
            </li>
        </ul>
    </div>
    </div>
  </nav>
  </>
}
