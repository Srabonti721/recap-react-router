import React from 'react';
import './photos.css'
const Photo = ({photo}) => {
    // console.log(photo);
    
    return (
        <div className='shared'>
            <p>{photo.title}</p>
        </div>
    );
};

export default Photo;