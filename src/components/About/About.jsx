import React from 'react';
import './About.css';

const About = () => {
  return (
    <div id='about' className='about'>
      <div className="about_title">
        <h1>About me</h1>
      </div>
      <div className="about_section">
        <div className="about_left">
            <img src="images/Manzoor.png" width="400px" height="500px" alt="" />
        </div>
        <div className="about_right">
            <div className="about_para">
                <p>I am an experienced frontend developer over a decade of professional expertise in the field. Throughout my career, I have had the privilege of collaborating with prestigious organizations, contributing to their success and growth.</p>
                <p>My passion for frontend development is not only reflected in my extensive experience but also in the enthusiasm and dedication I bring to each project.</p>
            </div>
            <div className="about_skills">
                <div className="about_skill"><p>HTML & CSS</p><hr style={{width: "50%"}}/></div>
                <div className="about_skill"><p>JavaScript</p><hr style={{width: "60%"}}/></div>
                <div className="about_skill"><p>React Js</p><hr style={{width: "80%"}}/></div>
                <div className="about_skill"><p>Next Js</p><hr style={{width: "70%"}}/></div>
            </div>
        </div>
      </div>
      <div className="about_achievements">
        <div className="about_achievement">
            <h1>2+</h1>
            <p>YEARS OF EXPERIENCE</p>
        </div>
        <hr />
        <div className="about_achievement">
            <h1>20+</h1>
            <p>PROJECTS COMPLETED</p>
        </div>
        <hr />
        <div className="about_achievement">
            <h1>10+</h1>
            <p>HAPPY CLIENTS</p>
        </div>
      </div>
    </div>
  )
}

export default About
