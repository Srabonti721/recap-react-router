import React, { Suspense, use, useState } from 'react';
import { useNavigate } from 'react-router';
import UserDetails2 from './UserDetails2';

const User = ({user}) => {

 
const [details, setDetails] = useState(false)
    // console.log(user);
    const navigate = useNavigate();
    const {id,name, email,phone, username} = user
     const userPromise = fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res=>res.json())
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
      <button onClick={()=>setDetails(!details)} className='btn w-full mt-4'>{details?"Hide":"show"} Details</button>
      {
        details && <Suspense fallback={<span>loading....</span>}>
<UserDetails2 userPromise={userPromise}></UserDetails2>
        </Suspense>
      }
    </div>
  </div>
</div>
    );
};

export default User;