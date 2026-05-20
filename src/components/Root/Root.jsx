import React from 'react';
import Home from '../Home/Home';
import Navbar from '../Navbar/Navbar';
import { Outlet, useNavigation } from 'react-router';
import Footer from '../Footer/Footer';
import SideBar from '../SideBar/SideBar';

const Root = () => {
    const navigation = useNavigation();
    const isNavigation = Boolean(navigation.location)
    return (
        <div>
            <Navbar></Navbar>
            <div className='flex gap-4 px-4 my-6'>
                <div className='w-1/4 '>
                    <SideBar></SideBar>
                </div>
                {
                    isNavigation && <p className='text-3xl'> loading...</p>
                }
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;