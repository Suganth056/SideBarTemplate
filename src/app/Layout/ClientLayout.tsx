'use client';

import {useState,ReactNode} from 'react';
import SideBar from './SideBar'

export default function ClientLayout({children}:{children:ReactNode}){
    return(
        <div className='w-full p-0 m-0 min-h-screen'>
            <div className='w-full p-0 m-0 min-h-screen relative'>
                <SideBar />
            </div>      
        </div>
    )
}