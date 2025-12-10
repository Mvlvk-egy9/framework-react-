import React from 'react'

export default function Contact() {
  return <>
  <div className="w-75 mx-auto pb-5">
          <h2 className="text-uppercase fw-bolder fs-1 pt-5 mt-5 text-port text-center">contact Component</h2>
          <div className="d-flex justify-content-center align-items-center ">
            <div className="bg-port me-3 " style={{ width: '80px', height: '4px' }}></div>
            <i className="fa-solid fa-star mx-3 fs-5 text-port"></i>
            <div className="bg-port ms-3 " style={{ width: '80px', height: '4px' }}></div>
          </div>

<div className="form-floating mb-3">
  <input type="text" className="form-control" id="userName" placeholder="name@example.com"/>
  <label htmlFor="userName">User Name :</label>
</div>
<div className="form-floating mb-3">
  <input type="number" className="form-control" id="userAge" placeholder="Password"/>
  <label htmlFor="userAge">User Age :</label>
</div>
<div className="form-floating mb-3">
  <input type="email" className="form-control" id="userEmail" placeholder="name@example.com"/>
  <label htmlFor="userEmail">User Email :</label>
</div>
<div className="form-floating mb-3">
  <input type="password" className="form-control" id="userPassword" placeholder="Password"/>
  <label htmlFor="userPassword">User Password :</label>
</div>
<button className='btn-contact text-white'>Send Message</button>
</div>
  </>
}
