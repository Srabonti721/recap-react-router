import React from 'react';
import { useLoaderData, useNavigate, useParams } from 'react-router';

const UserDetails = () => {
    const navigate = useNavigate();
    const user = useLoaderData()
    console.log("user comming", user);
    const {userId} = useParams()
    console.log(userId);
    
    return (
        <div className='border m-2 p-2 rounded-2xl border-amber-500'>
            <h2 className='text-xl font-semibold my-2'>Name : {user.name}</h2>
           <p>City : {user.address.city}</p>
           <p>catchPhrase: {user.company.catchPhrase}</p>
           <button onClick={()=>fetch(navigate(-1))} className='btn my-2 bg-amber-100'>Go Back</button>
        </div>
    );
};

export default UserDetails;