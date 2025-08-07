import Logo from '../assets/Logo.png';
import React, { useEffect, useState } from 'react'

export const Header = () => {

    const [theme, setTheme] = useState(JSON.parse(localStorage.getItem("todotheme")) || "light");

    useEffect(() => {
        localStorage.setItem("todotheme", JSON.stringify(theme));
        document.documentElement.removeAttribute('class');
        document.documentElement.classList.add(theme);
    }, [theme])


    return (
        <header>
            <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5 dark:bg-gray-800">
                <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
                    <a href="/" className="flex items-center">
                        <img src={Logo} className="mr-3 h-6 sm:h-20" alt="To DO Logo" />
                        <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">To Do</span>
                    </a>
                    <div className="flex items-center lg:order-2">
                        <div className="theme-selector">
                            <span onClick={() => setTheme("dark")} className={`${theme === 'dark' ? 'w-8 h-8' : 'w-6 h-6'} relative inline-flex items-center justify-center overflow-hidden bg-gray-100 rounded-full dark:bg-gray-600 mr-3`}></span>
                            <span onClick={() => setTheme("medium")} className={`${theme === 'medium' ? 'w-8 h-8' : 'w-6 h-6'} relative inline-flex items-center justify-center overflow-hidden bg-gray-400 rounded-full dark:bg-gray-400 mr-3`}></span>
                            <span onClick={() => setTheme("light")} className={`${theme === 'light' ? 'w-8 h-8' : 'w-6 h-6'} relative inline-flex items-center justify-center overflow-hidden bg-gray-200 rounded-full dark:bg-gray-200 mr-3`}></span>


                        </div>


                        <button data-collapse-toggle="mobile-menu-2" type="button" className="inline-flex items-center p-2 ml-1 text-sm text-gray-500 rounded-lg lg:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="mobile-menu-2" aria-expanded="false">
                            <span className="sr-only">Open main menu</span>
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path></svg>
                            <svg className="hidden w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                        </button>
                    </div>

                </div>
            </nav>
        </header >
    )
}
