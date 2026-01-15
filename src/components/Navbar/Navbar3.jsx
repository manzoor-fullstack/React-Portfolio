import React from 'react'
import './Navbar.css'

function Navbar3() {
  return (
    <>
      <nav className="navbar navbar-expand-lg ">
  <div className="container">
    <a className="logo" >Manzoor</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse nav-menu" id="navbarSupportedContent">
      <ul className="navbar-nav mx-auto mb-2 mb-lg-0 ">
        <li className="nav-item ">
          <a className="nav-link anchor-link">Home</a>
        </li>
        <li className="nav-item ">
          <a className="nav-link anchor-link" href="#">About</a>
        </li>
        <li className="nav-item ">
          <a className="nav-link anchor-link" href="#">Services</a>
        </li>
        <li className="nav-item ">
          <a className="nav-link anchor-link" href="#">Portfolio</a>
        </li>
        <div className="nav-connect">
                           Connect With Me
                    </div>
        
      </ul>
      
    </div>
  </div>
</nav>
    </>
  )
}

export default Navbar3


