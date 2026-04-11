"use client"

import Link from 'next/link'
import { signOut, useSession } from '../lib/auth-client'
import Image from 'next/image'
import NavLink from './NavLink'
import { getUserNotifications, updateActiveStatus } from '../actions/users/UserAction'
import { useEffect, useState } from 'react'
import { FaBars, FaXmark } from 'react-icons/fa6'


export default function Header() {
    const { data, isPending } = useSession();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [notification, setNotification] = useState({
        hasPendingFriend: false,
        hasUnseenMsg: false
    });

    useEffect(() => {
        (async () => {
            const notifications = await getUserNotifications(data?.user?.id);
            setNotification(notifications);
        })();
    }, [data]);


    const handleSignOut = async () => {
        await updateActiveStatus(data?.user?.id, false)
        await signOut();
    }
    return (
        <>
            <header className='py-5'>
                <div className="container flex justify-between items-center">
                    <Link href="/" className="text-3xl font-bold uppercase text-yellow-600">
                        <Image src="/logo.png" width={150} height={50} alt="logo" className='w-40 rounded-sm' loading="eager" />
                    </Link>
                    <nav className={`absolute z-10 top-0 ${isMenuOpen ? 'left-0' : '-left-full'} w-80 h-screen bg-gray-800 lg:flex items-center justify-center transition-all p-10 lg:static lg:h-auto lg:w-auto lg:bg-transparent`}>
                        <ul className={`flex flex-col lg:flex-row gap-8 `}>
                            <li><NavLink href="/friends">Friends</NavLink></li>
                            <li className='relative'><NavLink href="/friend-request">Friend Request
                                {
                                    notification?.hasPendingFriend && <span className="absolute -right-4 -top-1 flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                                    </span>
                                }
                            </NavLink></li>
                            <li><NavLink href="/friend-suggestion">Friend Suggestion</NavLink></li>
                            <li className='relative'><NavLink href="/messenger">
                                Messenger
                                {
                                    notification.hasUnseenMsg && <span className="absolute -right-4 -top-1 flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                                    </span>
                                }
                            </NavLink></li>
                        </ul>
                    </nav>
                    <div className='flex items-center gap-5'>
                        {
                            isPending ? <span>Wait...</span> : (


                                !data?.user ? (
                                    <>
                                        <Link href="/login" className='bg-amber-600 px-6 py-2 rounded-md text-white font-semibold'>Login</Link>
                                        <Link href="/signup" className='bg-blue-600 px-6 py-2 rounded-md text-white font-semibold'>Sign Up</Link>
                                    </>
                                ) : <button onClick={handleSignOut}>Logout</button>
                            )
                        }
                        <div className="lg:hidden">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>{
                                isMenuOpen ? <FaXmark className='text-2xl'/> : <FaBars className='text-2xl' />
                            } </button>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}
