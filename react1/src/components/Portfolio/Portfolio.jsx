import React, { useState } from 'react'

export default function Portfolio() {
  const [selectedImg, setSelectedImg] = useState(null)

  const images = [
    "/portfolio/imgi_1_poert1.png",
    "/portfolio/imgi_2_port2.png",
    "/portfolio/imgi_3_port3.png",
    "/portfolio/imgi_1_poert1.png",
    "/portfolio/imgi_2_port2.png",
    "/portfolio/imgi_3_port3.png",
  ]

 ["filter"](img => img) 

  return (
    <>
      <section className="py-5 text-center text-white">
        <div className="container py-4">
          <h2 className="text-uppercase fw-bolder fs-1 mb-4 pt-5 text-port">Portfolio Component</h2>
          <div className="d-flex justify-content-center align-items-center mb-5">
            <div className="bg-port me-3 " style={{ width: '80px', height: '4px' }}></div>
            <i className="fa-solid fa-star mx-3 fs-5 text-port"></i>
            <div className="bg-port ms-3 " style={{ width: '80px', height: '4px' }}></div>
          </div>

          <div className="row g-5">
            {images.map((src, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div 
                  className="position-relative overflow-hidden rounded-3 cursor-pointer"
                  onClick={() => setSelectedImg(src)}>
                  <img src={src} className="img-fluid rounded-3" alt={`work ${index + 1}`} />
                  <div className="position-absolute top-0 start-0 w-100 h-100 bg-success bg-opacity-75 d-flex justify-content-center align-items-center  opacity-0 hover-opacity-100 transition">
                    <i className="fa-solid fa-plus fa-6x text-white"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {selectedImg && (
        <div 
          className="position-fixed top-0 start-0 w-100 h-100 bg-primary bg-opacity-25 d-flex justify-content-center align-items-center z-9999"
          style={{ zIndex: 99999999 }}
          onClick={() => setSelectedImg(null)} 
        >
          <img 
            src={selectedImg} 
            alt=" enlarged" 
            className="img-fluid rounded-3 shadow-lg"
            style={{ maxHeight: '90vh', maxWidth: '90vw' }}
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}
      
    </>
  )
}