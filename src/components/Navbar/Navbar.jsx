import React, { useRef, useState } from 'react';
import './Navbar.css';
import { Link as ScrollLink } from 'react-scroll';

const Navbar = () => {
  const [menu, setMenu] = useState("home");

  const menuRef = useRef();

  const openMenu = () => {
    menuRef.current.style.right = "0px";
  }

  const closeMenu = () => {
    menuRef.current.style.right = "-360px";
  }

  return (
    <>
    <div className='navbar'>
      <h2>Manzoor</h2>
      <img src="images/remove-bg.png" onClick={openMenu} width="40px" height="40px" className='nav_mob_open' alt="" />
      <ul className="nav-menu" ref={menuRef}>
        <img src="images/cross-remove.png" onClick={closeMenu} className='nav_mob_close' width="40px" height="40px" alt="" />
        <li className={`${menu === "home" ? "active" : ''} anchor-link`} onClick={() => setMenu("home")}>  <ScrollLink
            to='home'
            smooth={true}
            duration={1000}
            offset={10}
          > <p>Home</p> </ScrollLink></li>
        <li className={`${menu === "about" ? "active" : ''} anchor-link`} onClick={() => setMenu("about")}>
          <ScrollLink
            to='about'
            smooth={true}
            duration={1000}
            offset={10}
          >
            <p>About Me</p></ScrollLink></li>
        <li className={`${menu === "services" ? "active" : ''} anchor-link`} onClick={() => setMenu("services")}>
          <ScrollLink
            to='services'
            smooth={true}
            duration={1000}
            offset={10}
          >
            <p>Services</p></ScrollLink></li>
        <li className={`${menu === "portfolio" ? "active" : ''} anchor-link`} onClick={() => setMenu("portfolio")}>
          <ScrollLink
            to='portfolio'
            smooth={true}
            duration={1000}
            offset={10}
          >
            <p>Portfolio</p></ScrollLink></li>
        <li className={`${menu === "contact" ? "active" : ''} anchor-link`} onClick={() => setMenu("contact")}>
          <ScrollLink
            to='contact'
            smooth={true}
            duration={1000}
            offset={10}
          >
            <p>Contact</p></ScrollLink></li>
      </ul>
      <div className="nav-connect">
        <ScrollLink
          className='anchor-link'
          to='contact'
          smooth={true}
          duration={1000}
          offset={10}
        >
          Connect With Me</ScrollLink></div>
    </div>

   
    </>
  )
}

export default Navbar
