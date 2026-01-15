import React from 'react'
import './Footer.css';

const Footer = () => {
    return (
        <div className='footer'>
            <div className="footer_top">
                <div className="footer_top_left">
                    <h1>Manzoor</h1>
                    <p>I am a frontend developer from Punjab, Pakistan with 2 years of experience in companies like C-ZONE and Promotezz International.</p>
                </div>
                <div className="footer_top_right">
                    <div className="footer_email_input">
                        <i class="fa-solid fa-user"></i>
                        <input type="email" name="" placeholder='Enter your email' id="" />
                    </div>
                    <div className="footer_subscribe">Subscribe</div>
                </div>
                </div>
                <hr />
                <div className="footer_bottom">
                    <p className='footer_bottom_left'>
                        &copy; 2024 Manzoor Ahmed. All rights are reserved.
                    </p>
                    <div className="footer_bottom_right">
                        <p>Term of Services</p>
                        <p>Privacy Policy</p>
                        <p>Connect with me</p>
                    </div>
                </div>
            

        </div>
    )
}

export default Footer
