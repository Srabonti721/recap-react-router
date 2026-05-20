import React from 'react';
import { useLoaderData } from 'react-router';
import Photo from './Photo';

const Photos = () => {
    const photos = useLoaderData();
    // console.log(photos);
    
    return (
        <div>
            <h2>photos {photos.length}</h2>
            {
                photos.map(photo=><Photo key={photo.id} photo={photo}></Photo>)
            }
        </div>
    );
};

export default Photos;