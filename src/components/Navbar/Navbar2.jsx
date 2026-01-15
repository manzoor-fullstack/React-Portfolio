import React, { useEffect, useState } from 'react'
import './Navbar.css';
import { Link as ScrollLink } from 'react-scroll';


const Navbar2 = () => {

    const [menu, setMenu] = useState("");

    const [nav, setNav] = useState(false);

    const changeValueOnScroll = () => {
        const scrollValue = document.documentElement.scrollTop;
        setNav(scrollValue > 100);
    };

    useEffect(() => {
        window.addEventListener('scroll', changeValueOnScroll);
        return () => {
            window.removeEventListener('scroll', changeValueOnScroll);
        };
    }, []);


    return (
        <>
            <nav className="navbar navbar-expand-lg ">
                <div className="container">
                    <ScrollLink
                        to='home'
                        smooth={true}
                        duration={1000}
                        offset={10}
                    > <p className="logo">Manzoor</p> </ScrollLink>
                    {/* <button class="btn btn-primary" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight">Toggle right offcanvas</button> */}
                    {/* <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight" >
                        <span className="navbar-toggler-icon"></span>
                    </button> */}

                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse justify-content-end navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0 nav-menu">
                            <li className={`${menu === "home" ? "active" : ''} anchor-link nav-item`}
                            >  <ScrollLink
                                to='home'
                                smooth={true}
                                duration={1000}
                                offset={10}
                                onClick={() =>
                                    setMenu("home")}
                            > <p>Home</p> </ScrollLink></li>
                            <li className={`${menu === "about" ? "active" : ''} anchor-link nav-item`} >  <ScrollLink
                                to='about'
                                smooth={true}
                                duration={1000}
                                offset={10}
                                onClick={() => setMenu("about")}
                            > <p>About</p> </ScrollLink></li>
                            <li className={`${menu === "services" ? "active" : ''} anchor-link nav-item`}  >  <ScrollLink
                                to='services'
                                smooth={true}
                                duration={1000}
                                offset={10}
                                onClick={() => setMenu("services")}
                            > <p>Services</p> </ScrollLink></li>
                            <li className={`${menu === "portfolio" ? "active" : ''} anchor-link nav-item`} >  <ScrollLink
                                to='portfolio'
                                smooth={true}
                                duration={1000}
                                offset={10}
                                onClick={() => setMenu("portfolio")}
                            > <p>Portfolio</p> </ScrollLink></li>
                            <li className={`${menu === "contact" ? "active" : ''} anchor-link nav-item`}>  <ScrollLink
                                to='contact'
                                smooth={true}
                                duration={1000}
                                offset={10}
                                onClick={() => setMenu("contact")}
                            > <p>Contact</p> </ScrollLink></li>

                        </ul>
                        <div className="nav-connect">
                            <ScrollLink
                                className='anchor-link'
                                to='contact'
                                smooth={true}
                                duration={1000}
                                offset={10}
                            >
                                Connect With Me</ScrollLink>
                        </div>
                    </div>
                </div>
            </nav>



            {/* <div className="offcanvas offcanvas-end nav-menu align-items-end" tabindex="-1" id="offcanvasRight" aria-labelledby="offcanvasRightLabel">

            <i class="fa-solid fa-xmark cross" data-bs-dismiss="offcanvas" aria-label="Close"></i>
                <ul className="navbar-nav mx-auto mb-2 mb-lg-0 off_nav">
                    <li className={`${menu === "home" ? "active" : ''} anchor-link nav-item`}  >  <ScrollLink
                        to='home'
                        smooth={true}
                        duration={1000}
                        offset={10}
                        onClick={() => setMenu("home")}
                    > <p>Home</p> </ScrollLink></li>
                    <li className={`${menu === "about" ? "active" : ''} anchor-link nav-item`} >  <ScrollLink
                        to='about'
                        smooth={true}
                        duration={1000}
                        offset={10}
                        onClick={() => setMenu("about")}
                    > <p>About</p> </ScrollLink></li>
                    <li className={`${menu === "services" ? "active" : ''} anchor-link nav-item`}  >  <ScrollLink
                        to='services'
                        smooth={true}
                        duration={1000}
                        offset={10}
                        onClick={() => setMenu("services")}
                    > <p>Services</p> </ScrollLink></li>
                    <li className={`${menu === "portfolio" ? "active" : ''} anchor-link nav-item`} >  <ScrollLink
                        to='portfolio'
                        smooth={true}
                        duration={1000}
                        offset={10}
                        onClick={() => setMenu("portfolio")}
                    > <p>Portfolio</p> </ScrollLink></li>
                    <li className={`${menu === "contact" ? "active" : ''} anchor-link nav-item`} >  <ScrollLink
                        to='contact'
                        smooth={true}
                        duration={1000}
                        offset={10}
                        onClick={() => setMenu("contact")}
                    > <p>Contact</p> </ScrollLink></li>

                </ul>
            </div> */}
        </>
    )
}

export default Navbar2
