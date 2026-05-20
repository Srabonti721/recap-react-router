import React, { use } from 'react';

const UserDetails2 = ({userPromise}) => {
    const user = use(userPromise)
    return (
        <div className='text-center my-2'>
            <p className='font-semibold'>{user.name}</p>
            <p><small>{user.username}</small></p>
        </div>
    );
};

export default UserDetails2;