import React from 'react';
import { useLoaderData } from 'react-router';
import User from './User';

const Users = () => {
    const usersData = useLoaderData() 
    // console.log(usersData);
    
    return (
        <div>
            <h2>user data={usersData.length}</h2>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-4'>
                {
                    usersData.map(user=><User key={user.id} user={user}></User>)
                }
            </div>
        </div>
    );
};

export default Users;