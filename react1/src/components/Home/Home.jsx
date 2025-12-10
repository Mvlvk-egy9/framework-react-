import React from 'react'
import frameworkImage from '../../../public/portfolio/avataaars.svg'
export default function Home() {
  return <>
  <div className='home d-flex justify-content-center align-items-center text-white'>
    <div className="text-center">
      <img src={frameworkImage} className='mt-5 pt-5 pb-5 w-75' alt="framework" />
  <h2 className='h2-about text-white text-uppercase'>start Framework</h2>
   <div className="d-flex justify-content-center align-items-center mb-3 ">
            <div className="bg-white me-3 " style={{ width: '80px', height: '4px' }}></div>
            <i className="fa-solid fa-star mx-3 fs-5 text-white"></i>
            <div className="bg-white ms-3 " style={{ width: '80px', height: '4px' }}></div>
          </div>
          <p className='text-white p-about pb-5'>Graphic Artist - Web Designer - Illustrator</p>
    </div>
  </div>
  </>
}
