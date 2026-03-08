import React, { useEffect, useRef } from 'react'
import { FaAngleRight } from 'react-icons/fa'
import { IoLanguage } from 'react-icons/io5'
import SimpleSlider from './Slaider'
import Faq from './faq'
import Footer from './footer.'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'



export default function Header() {
    const container = useRef();

    useGSAP(() => {
        gsap.to(".box", { x: 1280, duration: 15, repeat: -1 });
    }, { scope: container });

    return (

        <>

            {/* <div ref={container}>
                <p className=" overflow-hidden box w-10 ">gopalprajapat</p>
               
            </div> */}

            <div className='w-[100%]  bg-[url(/src/assets/banner.jpg)] bg-cover bg-center '>
                <div className='w-[100%] relative  h-screen bg-[rgba(0,0,0,0.7)]'>

                    <div className='max-w-[1180px]  mx-auto'>
                        <div className=' py-2  flex bg-transparent '>
                            <div className='w-[30%]'><img className='  max-w-[180px] max-h-[70px]' src="/src/assets/Netflix_Logo_PMS.png" alt="" /></div>
                            <div className='flex justify-end items-center gap-5 pr-5 w-[70%]'>
                                <button className=' text-white flex gap-1 h-[30px] items-center border px-2 rounded'><IoLanguage className='text-white' /><select className='w-[100px] outline-none' name="" id="">

                                    <option value="English">English</option><option value="Hindi">Hindi</option></select></button>
                                <button className='text-white bg-orange-700  px-3 text-[18px] py-[2px] rounded hover:bg-orange-900 hover:cursor-pointer'>Sign in</button>
                            </div>
                        </div>

                        <div className='text-white text-center top-[30%] md:top-[10%] px-20 md:px-0  md:transform sm:w-auto w-full  absolute  md:translate-[50%] '>
                            <h1 className=' text-4xl md:text-5xl lg:text-[52px] font-bold '>Unlimited movies,<br /> shows, and more</h1>
                            <h5 className=' py-3 text-[16px] md:text-[18px] font-bold'>Starts at ₹149. Cancel at any time.</h5>
                            <p className=' py-3 font-bold'>Ready to watch? Enter your email to create or restart your membership.
                            </p>
                            <div className=' py-4 gap-3 flex  flex-col sm:flex-row justify-center px-16'> <input type="email" className='pl-3 py-1  md:py-3 w-auto md:w-[300px] bg-[rgba(0,0,0,0.7)] border mr-3 rounded' name="email" id="1" placeholder=' Email address' /> <button className='bg-orange-700 w-45 sm:w-auto mx-auto sm:mx-0 font-[400] sm:text-[18px] md:text-[22px] rounded sm:py-2 md:py-[11px] rounded px-4 flex items-center gap-3 hover:bg-orange-800 hover:cursor-pointer'>Get Started <span><FaAngleRight /></span></button></div>
                        </div>

                    </div>





                </div>
                <div className='w-[100%] top-19/20 '> <img className='cover center' src="/src/assets/Screenshot.png" alt="curv" /> </div>




            </div>

            <div className=' w-[100%] pb-14 bg-[rgb(0,0,0)]'>
                <div className='max-w-[1180px]  mx-auto '>
                    <h2 className='text-white text-[26px] flex justify-center sm:justify-start px-3 md:px-0   font-medium py-5'>Trending Now</h2>


                    <div className='py-6 mx-20 sm:mx-0   sm:gap-3 md:gap-2 sm:px-8'>

                        <SimpleSlider />


                    </div>
                    <h2 className='text-white   flex justify-center sm:justify-start px-3 md:px-0 text-[26px] font-medium py-5'>More reasons to join
                    </h2>
                    <div className='grid   sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-8'>

                        <div className='md:w-[270px] h-[270px] mx-auto  p-4 rounded-[20px] bg-linear-20 from-[#250134] to-[#280405] text-white'>
                            <h4 className='text-[24px] font-[600]'>Enjoy on your TV</h4>
                            <p className='text-[16px] font-[400] py-4'>Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.</p>

                            <div>

                            </div>
                        </div>
                        <div className='md:w-[270px] h-[270px] mx-auto p-4 rounded-[20px] bg-linear-20 from-[#250134] to-[#280405] text-white'>
                            <h4 className='text-[24px] font-[600]'>Enjoy on your TV</h4>
                            <p className='text-[16px] font-[400] py-4'>Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.</p>

                            <div>

                            </div>
                        </div>
                        <div className='md:w-[270px] h-[270px] mx-auto p-4 rounded-[20px] bg-linear-20 from-[#250134] to-[#280405] text-white'>
                            <h4 className='text-[24px] font-[600]'>Enjoy on your TV</h4>
                            <p className='text-[16px] font-[400] py-4'>Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.</p>

                            <div>

                            </div>
                        </div>
                        <div className='md:w-[270px] h-[270px] mx-auto p-4 rounded-[20px] bg-linear-20 from-[#250134] to-[#280405] text-white'>
                            <h4 className='text-[24px] font-[600]'>Enjoy on your TV</h4>
                            <p className='text-[16px] font-[400] py-4'>Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.</p>

                            <div>

                            </div>
                        </div>
                    </div>

                    <h2 className='text-white text-[26px] flex justify-center sm:justify-start px-3 md:px-0 font-medium py-5'>Frequently Asked Questions

                    </h2>

                    <Faq />

                    <div className='w-[100%] py-10'>

                        <p className='text-white text-center text-[18px ] px-6 sm:px-0 py-4'>Ready to watch? Enter your email to create or restart your membership. </p>



                        <div className=' py-4 gap-3 flex  flex-col sm:flex-row justify-center px-16'> <input type="email" className='pl-3 py-3 md:w-[500px] text-white bg-[rgba(0,0,0,0.2)] border mr-3 rounded' name="email" id="1" placeholder=' Email address' /> <button className='bg-orange-700 font-[400] w-45 sm:w-auto mx-auto sm:mx-0 text-white text-[22px] rounded py-[11px] rounded px-4 flex items-center gap-3 hover:bg-orange-800 hover:cursor-pointer'>Get Started <span><FaAngleRight /></span></button></div>
                    </div>




                    <div>

                        <Footer />
                    </div>


                </div>

            </div>


        </>
    )
}
