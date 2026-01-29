import { useState } from 'react';
import logo_integers from '../assets/Logo-Integers.png';
import stars_enhace_optimize from '../assets/stars-enhace-optimize.svg';
import home_maindashboard from '../assets/home-maindashboard-square-01.svg';
import discover_circle from '../assets/discover-circle.svg';
import magic_wand_ai from '../assets/magic-wand-ai.svg';
import calendar_02 from '../assets/calendar-02.svg';
import elements_icon from '../assets/elements.svg';
import setting_02 from '../assets/setting-02.svg';
import book_open_article from '../assets/book-open-article.svg';
import logout_square_02 from '../assets/logout-square-02.svg';
import { ChevronLeft, ChevronRight, Moon, SunMedium } from "lucide-react";
import { Link, NavLink } from 'react-router';

const SideBar = ({ sideBar, setSideBar }) => {

    const [drop, setDrop] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    return (
        <>
            <div className={`transition-all duration-300 bg-neutral-n100 border-r-2 border-gray-200 flex flex-col justify-between h-screen sticky top-0 p-4-custom ${sideBar ? "w-18" : "w-65"}`}>
                <div>
                    <div className=" flex justify-between items-center">
                        <div>
                            <div className=" h-9 w-9.5"><img src={logo_integers} alt="" /></div>
                        </div>
                        <div className={` flex flex-col ${sideBar ? "hidden" : ""}`}>
                            <span className='text-xl-custom text-neutral-n800 font-medium-custom'>DigiSmart</span>
                            <span className='text-sm-custom text-neutral-n600 font-regular-custom'>Smart Marketing Solution</span>
                        </div>
                        <div className={` h-6 w-6 bg-gray-100 flex justify-center items-center rounded-base  ${sideBar ? "hidden" : ""}`}><button className='cursor-pointer' onClick={() => setSideBar(true)}><ChevronLeft size={20} /></button></div>
                    </div>

                    <div className={`bg-gray-100 flex justify-center items-center rounded-base mt-3-custom ${sideBar ? "" : "hidden"}`}>
                        <button className='cursor-pointer h-6 w-6' onClick={() => setSideBar(false)}><ChevronRight size={20} /></button>
                    </div>

                    <p className={`text-sm-custom font-regular-custom text-neutral-n500 my-4-custom ${sideBar ? "hidden" : ""}`}>Overview</p>

                    <div className={` ${sideBar ? "mt-10-custom" : ""}`}>
                        <ul className={`flex flex-col items-center gap-4 ${sideBar ? "" : "items-start ml-2-custom"}`}>
                            {/* <li className={`flex gap-2 rounded-lg hover:bg-primary-p000 ${sideBar ? "p-1" : "w-full py-1 px-2"}`}>
                                
                                    <span><img src={stars_enhace_optimize} alt="" className=' h-6 w-6' /></span>
                                    <span className={` ${sideBar ? "hidden" : ""}`}>AI Assistance</span>
                                


                            </li> */}
                            {/* <li className={` ${sideBar ? "p-1" : "w-full py-1 px-2"}`}>
                                <NavLink
                                    to="/"
                                    className="flex items-center gap-2 rounded-lg hover:bg-primary-p000"
                                >
                                    <span>
                                        <img src={stars_enhace_optimize} alt="" className='h-6 w-6' />
                                    </span>

                                    <span className={`${sideBar ? "hidden" : ""}`}>AI Assistance</span>
                                </NavLink>
                            </li> */}
                            <li className={`${sideBar ? "" : "w-full"}`}>
                                <NavLink
                                    to={"/"}
                                    className={`flex items-center gap-2 rounded-lg-custom hover:bg-primary-p000 w-full h-full px-2-custom py-1-custom`}
                                >
                                    <span>
                                        <img src={stars_enhace_optimize} alt="" className='h-6 w-6' />
                                    </span>

                                    <span className={`text-xl-custom font-regular-custom ${sideBar ? "hidden" : ""}`}>AI Assistance</span>
                                </NavLink>
                            </li>



                            {/* <li className={`flex gap-2 rounded-lg hover:bg-primary-p000 ${sideBar ? "p-1" : "w-full py-1 px-2"}`}>
                                <span><img src={home_maindashboard} alt="" className=' h-6 w-6' /></span>
                                <span className={` ${sideBar ? "hidden" : ""}`}>Realtime Overview</span>
                            </li> */}
                            {/* <li className={`rounded-lg hover:bg-primary-p000 ${sideBar ? "p-1" : "w-full py-1 px-2"}`}>
                                <NavLink
                                    to="/"
                                    className="flex items-center gap-2"
                                >
                                    <span>
                                        <img src={home_maindashboard} alt="" className='h-6 w-6' />
                                    </span>

                                    <span className={`${sideBar ? "hidden" : ""}`}>Realtime Overview</span>
                                </NavLink>
                            </li> */}
                            <li className={`${sideBar ? "" : "w-full"}`}>
                                <NavLink
                                    to={"/realtime"}
                                    className={`flex items-center gap-2 rounded-lg-custom hover:bg-primary-p000 w-full h-full px-2-custom py-1-custom`}
                                >
                                    <span>
                                        <img src={home_maindashboard} alt="" className='h-6 w-6' />
                                    </span>

                                    <span className={`text-xl-custom font-regular-custom ${sideBar ? "hidden" : ""}`}>Realtime Overview</span>
                                </NavLink>
                            </li>

                            <li className={`rounded-lg-custom ${sideBar ? "" : "w-full"}`}>
                                <span className={`hover:bg-primary-p000 rounded-lg-custom flex items-center justify-between cursor-pointer ${sideBar ? "p-1-custom" : "py-1-custom px-2-custom"}`} onClick={() => setDrop(!drop)}>
                                    <span className='flex items-center gap-2'>
                                        <span className=''><img src={discover_circle} alt="" className='h-6 w-6' /></span>
                                        <span className={`text-xl-custom font-regular-custom ${sideBar ? "hidden" : ""}`}>Discover</span>
                                    </span>
                                    <span className={`${sideBar ? "hidden" : ""}`}>
                                        <ChevronRight size={16} className={`text-neutral-n500 transition-all duration-200 ${drop ? "rotate-90" : "rotate-0"}`} />
                                    </span>
                                </span>

                                <ul className={`${sideBar ? "hidden" : ""} ml-7 overflow-hidden transition-all duration-300 ${drop ? "max-h-40" : "max-h-0"}`}>
                                    {/* <li className='my-2 text-gray-700 hover:bg-primary-p000 rounded-lg px-2 py-1'><NavLink style={{ border: "red solid 2px", height: "100%", width: "100%" }} to={"/"}>Data Scraper</NavLink></li> */}
                                    <li className='my-2-custom text-neutral-n600'>
                                        <NavLink
                                            to={"/dataScraper"}
                                            className="text-xl-custom font-regular-custom block w-full h-full hover:bg-primary-p000 rounded-lg-custom px-2-custom py-1-custom"
                                        >
                                            Data Scraper
                                        </NavLink>
                                    </li>
                                    

                                    {/* <li className='my-2 text-gray-700 hover:bg-primary-p000 rounded-lg px-2 py-1'><NavLink style={{border:"red solid 2px",height:"100%", width:"100%"}} to={"/"}>Seo Intelligence</NavLink></li> */}
                                    {/* <li className='my-2 text-gray-700 hover:bg-primary-p000 rounded-lg px-2 py-1'>
                                        <NavLink
                                            to="/"
                                            className="block w-full h-full"
                                        >
                                            Seo Intelligence
                                        </NavLink>
                                    </li> */}
                                    <li className='my-2-custom text-neutral-n600'>
                                        <NavLink
                                            to={"/seo"}
                                            className="text-xl-custom block w-full h-full hover:bg-primary-p000 rounded-lg-custom px-2-custom py-1-custom font-regular-custom"
                                        >
                                            Seo Intelligence
                                        </NavLink>
                                    </li>

                                </ul>
                            </li>

                            {/* <li className={`flex  gap-2 rounded-lg hover:bg-primary-p000 ${sideBar ? "p-1" : "w-full py-1 px-2"}`}>
                                <span><img src={magic_wand_ai} alt="" className=' h-6 w-6' /></span>
                                <span className={` ${sideBar ? "hidden" : ""}`}>Create</span>
                            </li> */}
                            {/* <li className={`rounded-lg hover:bg-primary-p000 ${sideBar ? "p-1" : "w-full py-1 px-2"}`}>
                                <NavLink
                                    to={"/"}
                                    className="flex items-center gap-2"
                                >
                                    <span>
                                        <img src={magic_wand_ai} alt="" className='h-6 w-6' />
                                    </span>

                                    <span className={`${sideBar ? "hidden" : ""}`}>Create</span>
                                </NavLink>
                            </li> */}
                            <li className={`${sideBar ? "" : "w-full"}`}>
                                <NavLink
                                    to={"/create"}
                                    className={`flex items-center gap-2 rounded-lg-custom hover:bg-primary-p000 w-full h-full px-2-custom py-1-custom`}
                                >
                                    <span>
                                        <img src={magic_wand_ai} alt="" className='h-6 w-6' />
                                    </span>

                                    <span className={`text-xl-custom font-regular-custom ${sideBar ? "hidden" : ""}`}>Create</span>
                                </NavLink>
                            </li>

                            {/* <li className={`flex  gap-2 rounded-lg hover:bg-primary-p000 ${sideBar ? "p-1" : "w-full py-1 px-2"}`}>
                                <span><img src={calendar_02} alt="" className=' h-6 w-6' /></span>
                                <span className={` ${sideBar ? "hidden" : ""}`}>Calendar</span>
                            </li> */}
                            {/* <li className={`rounded-lg hover:bg-primary-p000 ${sideBar ? "p-1" : "w-full py-1 px-2"}`}>
                                <NavLink
                                    to="/"
                                    className="flex items-center gap-2"
                                >
                                    <span>
                                        <img src={calendar_02} alt="" className='h-6 w-6' />
                                    </span>

                                    <span className={`${sideBar ? "hidden" : ""}`}>Calendar</span>
                                </NavLink>
                            </li> */}
                            <li className={`${sideBar ? "" : "w-full"}`}>
                                <NavLink
                                    to={"/calendar"}
                                    className={`flex items-center gap-2 rounded-lg-custom hover:bg-primary-p000 w-full h-full px-2-custom py-1-custom`}
                                >
                                    <span>
                                        <img src={calendar_02} alt="" className='h-6 w-6' />
                                    </span>

                                    <span className={`text-xl-custom font-regular-custom ${sideBar ? "hidden" : ""}`}>Calendar</span>
                                </NavLink>
                            </li>

                            {/* <li className={`flex  gap-2  rounded-lg hover:bg-primary-p000 ${sideBar ? "p-1" : "w-full py-1 px-2"}`}>
                                <span><img src={elements_icon} alt="" className=' h-6 w-6' /></span>
                                <span className={` ${sideBar ? "hidden" : ""}`}>Analyze</span>
                            </li> */}
                            {/* <li className={`rounded-lg hover:bg-primary-p000 ${sideBar ? "p-1" : "w-full py-1 px-2"}`}>
                                <NavLink
                                    to="/"
                                    className="flex items-center gap-2"
                                >
                                    <span>
                                        <img src={elements_icon} alt="" className='h-6 w-6' />
                                    </span>

                                    <span className={`${sideBar ? "hidden" : ""}`}>Analyze</span>
                                </NavLink>
                            </li> */}
                            <li className={`${sideBar ? "" : "w-full"}`}>
                                <NavLink
                                    to={"/analyze"}
                                    className={`flex items-center gap-2 rounded-lg-custom hover:bg-primary-p000 w-full h-full px-2-custom py-1-custom`}
                                >
                                    <span>
                                        <img src={elements_icon} alt="" className='h-6 w-6' />
                                    </span>

                                    <span className={`text-xl-custom font-regular-custom ${sideBar ? "hidden" : ""}`}>Analyze</span>
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="border-b-2 border-gray-200 pb-5-custom mb-12-custom">
                    <p className={`text-xs font-regular-custom text-neutral-n500 mb-4-custom ${sideBar ? "hidden" : ""}`}>Account</p>
                    <div className="">
                        <ul className='flex flex-col items-center gap-3'>
                            {/* <li className={`flex gap-2 rounded-lg hover:bg-primary-p000 ${sideBar ? "p-1" : "w-full py-1 px-2"}`}>
                                <span><img src={setting_02} alt="" className=' h-6 w-6' /></span>
                                <span className={` ${sideBar ? "hidden" : ""}`}>Setting</span>
                            </li> */}
                            {/* <li className={`rounded-lg hover:bg-primary-p000 ${sideBar ? "p-1" : "w-full py-1 px-2"}`}>
                                <NavLink
                                    to="/"
                                    className="flex items-center gap-2"
                                >
                                    <span>
                                        <img src={setting_02} alt="" className='h-6 w-6' />
                                    </span>

                                    <span className={`${sideBar ? "hidden" : ""}`}>Setting</span>
                                </NavLink>
                            </li> */}
                            <li className={`${sideBar ? "" : "w-full"}`}>
                                <NavLink
                                    to={"/setting"}
                                    className={`flex items-center gap-2 rounded-lg-custom hover:bg-primary-p000 w-full h-full px-2-custom py-1-custom`}
                                >
                                    <span>
                                        <img src={setting_02} alt="" className='h-6 w-6' />
                                    </span>

                                    <span className={`text-xl-custom font-regular-custom ${sideBar ? "hidden" : ""}`}>Setting</span>
                                </NavLink>
                            </li>

                            {/* <li className={`flex gap-2 rounded-lg hover:bg-primary-p000 ${sideBar ? "p-1" : "w-full py-1 px-2"}`}>
                                <span><img src={book_open_article} alt="" className=' h-6 w-6' /></span>
                                <span className={` ${sideBar ? "hidden" : ""}`}>Tutorials</span>
                            </li> */}
                            {/* <li className={`rounded-lg hover:bg-primary-p000 ${sideBar ? "p-1" : "w-full py-1 px-2"}`}>
                                <NavLink
                                    to="/"
                                    className="flex items-center gap-2"
                                >
                                    <span>
                                        <img src={book_open_article} alt="" className='h-6 w-6' />
                                    </span>

                                    <span className={`${sideBar ? "hidden" : ""}`}>Tutorials</span>
                                </NavLink>
                            </li> */}

                            <li className={`${sideBar ? "" : "w-full"}`}>
                                <NavLink
                                    to={"/tutorials"}
                                    className={`flex items-center gap-2 rounded-lg-custom hover:bg-primary-p000 w-full h-full px-2-custom py-1-custom`}
                                >
                                    <span>
                                        <img src={book_open_article} alt="" className='h-6 w-6' />
                                    </span>

                                    <span className={`text-xl-custom font-regular-custom ${sideBar ? "hidden" : ""}`}>Tutorials</span>
                                </NavLink>
                            </li>

                            <li className={`flex gap-2 rounded-lg-custom hover:bg-primary-p000 ${sideBar ? "p-1-custom" : "w-full px-2-custom py-1-custom"}`}>
                                <span><img src={logout_square_02} alt="" className=' h-6 w-6' /></span>
                                <span className={`text-xl-custom font-regular-custom ${sideBar ? "hidden" : ""}`}>Log out</span>
                            </li>
                        </ul>
                    </div>
                    <div className={`flex justify-between items-center absolute bottom-4  ${sideBar ? "left-1" : "left-4"}`}>
                        <div className="">
                            <div className=' bg-secondary-warning-w400 h-8 w-14.5 relative rounded-2xl-custom flex justify-between pl-[5px] py-1.5 pr-[5px]' onClick={() => setDarkMode(!darkMode)}>
                                <SunMedium size={20} className={`z-1 transition-all duration-500 ${darkMode ? "text-neutral-n100" : "text-neutral-n800"}`} />
                                <Moon size={20} className={`z-1 transition-all duration-500 ${darkMode ? "text-neutral-n800" : "text-neutral-n100"}`} />
                                <div className={`rounded-full-custom h-6.5 w-6.5 absolute top-[3px] transition-all duration-500 bg-neutral-n100 ${darkMode ? "left-7.5" : "left-0.5"}`}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
export default SideBar;
