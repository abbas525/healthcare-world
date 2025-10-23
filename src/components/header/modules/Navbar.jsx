import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
const Navbar = () => {
  

    
    const items = [
        {
            label: 'Home',
            url: '/',
            icon: '/images/icons/home.svg',
            icon2: '/images/icons/home-filled.svg',
            hideOnSmallScreen: true
        },
        {
            label: 'Exhibition',
            url: '/exhibition',
            icon:'/images/icons/webinar.svg',
            icon2: '/images/icons/webinar-filled.svg',
        },
        {
            label: 'Forum',
            url: '/forum',
            icon: '/images/icons/forum.svg',
            icon2:  '/images/icons/forum-filled.svg',
            
        },
        {
            label: 'Friends',
            url: '/friends',
            icon:  '/images/icons/friends.svg',
            icon2: '/images/icons/friends-filled.svg'
        },
        {
            label: 'Notification',
            url: '/notifications',
            icon: '/images/icons/notification.svg',
            icon2: '/images/icons/notification-filled.svg'
        },
        {
            label: 'Message',
            url:'/messages',
            icon: '/images/icons/message.svg',
            icon2:'/images/icons/message-filled.svg'
        }
    ];

    return ( 
        <div className="flex mx-auto">
            {items.map((item, index) => (
                <NavLink
                    key={index}
                    to={item.url}
                    className={({ isActive }) =>
                        `flex relative flex-col items-center font-normal text-[13px] py-4 sm:px-[15px] px-[8px] transition-all duration-300 ease-in-out transform leading-5 ${
                            isActive ? ' text-primary after:block after:h-[2px] after:w-full after:absolute after:bg-primary after:bottom-0 after:left-0' : 'text-secondary-text'
                        } ${item.hideOnSmallScreen ? 'hidden md:flex' : ''}`
                    }
                >
                     {({ isActive }) => (
                        <>
                            <div className="icon-wrapper relative size-[24px]">
                                <img
                                    src={item.icon}
                                    alt={item.label}
                                    className={`  icon absolute top-0 left-0 transition-opacity duration-300 ease-in-out ${
                                        isActive ? 'opacity-0' : 'opacity-100'
                                    }`}
                                />
                                <img
                                    src={item.icon2}
                                    alt={item.label}
                                    className={` icon absolute top-0 left-0 transition-opacity duration-300 ease-in-out ${
                                        isActive ? 'opacity-100' : 'opacity-0'
                                    }`}
                                />
                            </div>
                            <span className='hidden sm:block'>{item.label}</span>
                        </>
                    )}
                    
                </NavLink>
            ))}
        </div>
     );
}
 
export default Navbar;