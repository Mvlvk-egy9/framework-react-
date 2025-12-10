import React from 'react'

export default function About() {
  return <>
  <div className='home'>
    <div className='container mt-5 pt-5'>
       <h2 className='h2-about text-white text-uppercase pt-5 mt-5 text-center'>About Component</h2>
              <div className="d-flex justify-content-center align-items-center mb-5">
            <div className="bg-white me-3 " style={{ width: '80px', height: '4px' }}></div>
            <i className="fa-solid fa-star mx-3fs-5  text-white"></i>
            <div className="bg-white ms-3 " style={{ width: '80px', height: '4px' }}></div>
          </div>
  <div className='d-flex gap-5 text-white p-about pb-5  justify-content-center align-items-center'>
    <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
   <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
  </div>
    </div>
  </div>
  </>
}
