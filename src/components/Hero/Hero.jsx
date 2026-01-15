import React from 'react';
import './Hero.css';
import { Link as ScrollLink } from 'react-scroll';
const Hero = () => {
  return (
    <div id='home' className='hero'>
    <img src='images/Manzoor.png' width="250px" height="250px" alt="Profile_img" />
      <h1><span>I'm Manzoor Ahmed,</span> frontend developer based in Pakistan.</h1>
      <p>I am a frontend developer from Punjab, Pakistan with 2 years of experience in mutliple companies like C-ZONE and Promotezz International.</p>
      <div className="hero_action">
        <div className="hero_connect">
        <ScrollLink 
            className='anchor-link' 
            to='contact' 
            smooth={true} 
            duration={1000} 
            offset={10}
          >
        Connect With Me</ScrollLink></div>
        <div className="hero_resume">My resume</div>
      </div>
    </div>
  )
}

export default Hero
