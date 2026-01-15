import React from 'react'
import './Contact.css';

const Contact = () => {

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "65abfa85-519c-4bf3-95a5-662629daae08");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      alert(res.message);
    }
  };




  return (
    <div id='contact' className='contact'>
      <div className="contact_title">
        <h1>Get in touch</h1>
      </div>
      <div className="contact_section">
        <div className="contact_left">
            <h1>Let's talk</h1>
            <p>I'm currently available to take on new projects, so feel free to send me a message about anything that you want me to work on. You can contact anytime.</p>
            <div className="contact_details">
                <div className="contact_detail">
                <i class="fa-solid fa-envelope"></i><p>manzoorjam@gmail.com</p>
                </div>
                <div className="contact_detail">
                <i class="fa-solid fa-phone"></i><p>+92318-6314490</p>
                </div>
                <div className="contact_detail">
                <i class="fa-solid fa-location-dot"></i><p>Rahim Yar Khan,Punjab, Pakistan</p>
                </div>
            </div>
        </div>
         
            <form onSubmit={onSubmit} className="contact_right">
            <label htmlFor="">Your Name</label>
            <input type="text" name="name" placeholder='Enter Your Name' id="" />
            <label htmlFor="">Your Email</label>
            <input type="email" name="email" placeholder='Enter Your Email' id="" />
            <label htmlFor="">Write your message here</label>
            <textarea name="message" rows="8" id=""></textarea>
            <button type="submit" className='contact_submit'>Submit now</button>
            </form>
      </div>
    </div>
  )
}

export default Contact
