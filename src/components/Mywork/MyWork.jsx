import React from 'react'
import './MyWork.css';
import Mywork_data from '../../assets/Mywork_data';

const MyWork = () => {
  return (
    <div id='portfolio' className='mywork'>
    <div className="mywork_title">
        <h1>My latest work</h1>
    </div>
    <div className="mywork_container">
        {
            Mywork_data.map((work, index) =>{
                return <img src={work.w_img} width="100%" height="" alt="image" key={index} />
            })
        }
    </div>
    <div className="mywork_showmore">
        <p>Show More</p>
        <i class="fa-solid fa-arrow-right"></i>
        
    </div>
      
    </div>
  )
}

export default MyWork
