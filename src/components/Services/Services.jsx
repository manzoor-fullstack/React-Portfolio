import React from 'react'
import './Services.css';
import Services_data from '../../assets/Services_data';

const Services = () => {
  return (
    <div id='services' className='services'>
    <div className="services_title">
        <h1>My Services</h1>
    </div>
    <div className="services_container">
        {
            Services_data.map((value, index) =>{
                return <div className="services_format" key={index}>
                    <h3>{value.s_no}</h3>
                    <h2>{value.s_name}</h2>
                    <p>{value.s_desc}</p>
                    <div className="services_readmore">
                        <p>Read More</p>
                        <i class="fa-solid fa-arrow-right"></i>
                    </div>
                </div>
            })
        }
    </div>
      
    </div>
  )
}

export default Services
