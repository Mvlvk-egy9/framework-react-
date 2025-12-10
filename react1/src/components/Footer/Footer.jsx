import React from 'react';

export default function Footer() {
  return <>
    <footer id='footer' className='bg-nav text-white'>
      <div className='container py-5'>
        <div className='row text-center'>
          <div className='col-md-4 mb-4 mb-md-0'>
            <h2 className='text-uppercase mb-3'>Location</h2>
            <p>2215 John Daniel Drive</p>
            <p>Clark, MO 65243</p>
          </div>

          <div className='col-md-4 mb-4 mb-md-0'>
            <h2 className='text-uppercase mb-3'>Around the web</h2>
            <div className='d-flex justify-content-center gap-3'>
              <div className='icon-content'>
                <i className='fa-brands fa-facebook fa-lg'></i>
              </div>
              <div className='icon-content'>
                <i className='fa-brands fa-linkedin fa-lg'></i>
              </div>
              <div className='icon-content'>
                <i className='fa-brands fa-twitter fa-lg'></i>
              </div>
              <div className='icon-content'>
                <i className='fa-solid fa-earth-africa fa-lg'></i>
              </div>
            </div>
          </div>

          <div className='col-md-4 mb-4 mb-md-0'>
            <h2 className='text-uppercase mb-3'>About Freelancer</h2>
            <p>Freelance is a free to use, licensed Bootstrap theme created by Route.</p>
          </div>
        </div>
      </div>
      <div className='bg-footer text-center py-4 mt-auto'>
        <p className='mb-0'>Copyright © Your Website 2021</p>
      </div>
    </footer>
  </>
}