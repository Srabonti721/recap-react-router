import React from 'react';
import { NavLink } from 'react-router';
import './navbar.css'
const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm container mx-auto">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            <NavLink to='/' className='mr-5 text-xl '>Home</NavLink>
            <NavLink to='/posts' className='mr-5 text-xl '>Post</NavLink>
            <NavLink to='/users' className='mr-5 text-xl'>Users</NavLink>
            <NavLink to='/photos' className='mr-5 text-xl'>Photos</NavLink>
            <NavLink to='/comments' className='mr-5 text-xl'>Comments</NavLink>
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">My navbar</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 ">
          <NavLink to='/' className='mr-10 text-xl '>Home</NavLink>
          <NavLink to='/posts' className='mr-10 text-xl'>Post</NavLink>
          <NavLink to='/users' className='mr-10 text-xl'>Users</NavLink>
          <NavLink to='/photos' className='mr-5 text-xl'>Photos</NavLink>
          <NavLink to='/comments' className='mr-5 text-xl'>Comments</NavLink>
        </ul>
      </div>
      <div className="navbar-end">
        <a className="btn">login</a>
      </div>
    </div>

  );
};

export default Navbar;