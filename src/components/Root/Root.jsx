import React from 'react';
import Home from '../Home/Home';
import Navbar from '../Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Footer/Footer';
import SideBar from '../SideBar/SideBar';

const Root = () => {
    return (
        <div>
            <Navbar></Navbar>
            <div className='flex gap-4 px-4 my-6'>
                <div className='w-1/4 '>
                    <SideBar></SideBar>
                </div>
 <Outlet></Outlet>
               
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;