import React from 'react'
import { IoLanguage } from 'react-icons/io5'

export default function Footer() {
    return (
        <>
            <div className='text-white py-7' >

                <p className='py-3 px-3'>Questions? Call <a type='number' href='tel' > 000-800-919-1743</a></p>

                <div className='grid ms-20 sm:ms-0  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 py-10'>

                    <div className='py-3 sm:ml-14 underline   text-sm/8'>
                        <ul >
                            <li className='hover:ps-2 ease-in-out duration-200 cursor-pointer'>
                                <a href="">
                                    FAQ

                                </a>
                            </li>
                             <li className='hover:ps-2 ease-in-out duration-200 cursor-pointer'>
                                <a href="">
                                    Investor Relations

                                </a>
                            </li>
                             <li className='hover:ps-2 ease-in-out duration-200 cursor-pointer'>
                                <a href="">
                                    Privacy

                                </a>
                            </li>
                             <li className='hover:ps-2 ease-in-out duration-200 cursor-pointer'>
                                <a href="">
                                    Speed Test

                                </a>
                            </li>
                        </ul>
                    </div>
                    <div className='py-3 sm:ml-14 underline text-sm/8'>
                        <ul>
                             <li className='hover:ps-2 ease-in-out duration-200 cursor-pointer'>
                                <a href="">
                                    Help Centre

                                </a>
                            </li>
                             <li className='hover:ps-2 ease-in-out duration-200 cursor-pointer'>
                                <a href="">
                                    Jobs

                                </a>
                            </li>
                             <li className='hover:ps-2 ease-in-out duration-200 cursor-pointer'>
                                <a href="">
                                    Cookie Preferences

                                </a>
                            </li>
                             <li className='hover:ps-2 ease-in-out duration-200 cursor-pointer'>
                                <a href="">
                                    Legal Notices

                                </a>
                            </li>
                        </ul>
                    </div>
                    <div className='py-3 sm:ml-14 underline text-sm/8'>
                        <ul>
                             <li className='hover:ps-2 ease-in-out duration-200 cursor-pointer'>
                                <a href="">
                                    Account

                                </a>
                            </li>
                             <li className='hover:ps-2 ease-in-out duration-200 cursor-pointer'>
                                <a href="">
                                    Ways to Watch

                                </a>
                            </li>
                             <li className='hover:ps-2 ease-in-out duration-200 cursor-pointer'>
                                <a href="">
                                    Corporate Information

                                </a>
                            </li>
                             <li className='hover:ps-2 ease-in-out duration-200 cursor-pointer'>
                                <a href="">
                                    Only on Netflix

                                </a>
                            </li>
                        </ul>
                    </div>
                    <div className='py-3 sm:ml-14 underline text-sm/8'>
                        <ul>
                             <li className='hover:ps-2 ease-in-out duration-200 cursor-pointer'>
                                <a href="">
                                    Media Centre

                                </a>
                            </li>
                             <li className='hover:ps-2 ease-in-out duration-200 cursor-pointer'>
                                <a href="">
                                    Terms of Use

                                </a>
                            </li>
                             <li className='hover:ps-2 ease-in-out duration-200 cursor-pointer'>
                                <a href="">
                                    Contact Us

                                </a>
                            </li>

                        </ul>
                    </div>

                </div>


                <button className=' text-white flex justify-self-center sm:justify-self-start px-3 gap-1 h-[30px] items-center border px-2 my-6 rounded'><IoLanguage className='text-white' /><select className='w-[100px] outline-none' name="" id="">

                    <option value="English">English</option><option value="Hindi">Hindi</option></select></button>
                <p className='py-7 flex justify-center sm:justify-start px-3'>Netflix India</p>

                <p className='text-[14px] flex justify-center sm:justify-start px-3 py-6'>This page is protected by Google reCAPTCHA to ensure you're not a bot.
                    <span className='text-blue-500 underline'>Learn more.</span>
                </p>
            </div>


        </>
    )
}
