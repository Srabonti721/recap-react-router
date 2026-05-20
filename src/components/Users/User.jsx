import React from 'react';
import { useNavigate } from 'react-router';

const User = ({user}) => {
    // console.log(user);
    const navigate = useNavigate();
    const {id,name, email,phone, username} = user
    return (
<div className="card  bg-base-100 shadow-sm">
  <div className="card-body">
    <span className="badge badge-xs badge-warning">{username}</span>
    <div className="flex justify-between">
      <h2 className="text-xl font-bold">{name}</h2>
      <span className="text-sm"> street:{user.address.street}</span>
    </div>
    <div className="card bg-base-100 card-xs shadow-sm">
  <div className="card-body">
    <h2 className="card-title">company details</h2>
    <h2 className='text-xl '>{user.company.name}</h2>
        <h3 className='font-semibold'>{email}</h3>
        <p className='font-bold'>{phone}</p>
  </div>
</div>
    <div className="mt-6">
      <button onClick={()=>navigate(`/users/${id}`)} className="btn btn-primary btn-block">Subscribe</button>
    </div>
  </div>
</div>
    );
};

export default User;