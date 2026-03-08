
import React from 'react'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


export default function SimpleSlider() {
    var settings = {
        autoplay: true,
        swipe:true,
        touchMove:true,
        verticalSwiping:true,
        infinite: true,
        speed: 1000,
        slidesToShow: 5,
        initialSlide: 0,
        slidesToScroll: 5,
        responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 5,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          initialSlide: 3
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
           initialSlide: 2
        }
      },
       {
        breakpoint: 470,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
           initialSlide: 1
        }
      }
    ]
    };
    return (
        <Slider {...settings}>
            <div className='w-[150px] h-[300px] ml-3 sm:ml-0  rounded relative hover:scale-115 duration-500'>
                <span className='text-[100px] absolute font-[900] mask-from-neutral-800 top-30 '>1</span>
                <img className='rounded' src="/src/assets/1.webp" alt="postter" />
            </div>
            <div className='w-[150px] h-[300px] ml-3 sm:ml-0 rounded relative  hover:scale-115 duration-500'>
                <span className='text-[100px] absolute font-[900] mask-from-neutral-800 top-30'>2</span>
                <img className='rounded' src="/src/assets/2.webp" alt="postter" />
            </div>
            <div className='w-[150px] h-[300px] ml-3 sm:ml-0 rounded relative  hover:scale-115 duration-500'>
                <span className='text-[100px] absolute font-[900] mask-from-neutral-800 top-30'>3</span>
                <img className='rounded' src="/src/assets/3.webp" alt="postter" />
            </div>
            <div className='w-[150px] h-[300px] ml-3 sm:ml-0 rounded relative  hover:scale-115 duration-500'>
                <span className='text-[100px] absolute font-[900] mask-from-neutral-800 top-30'>4</span>
                <img className='rounded' src="/src/assets/4.webp" alt="postter" />
            </div>
            <div className='w-[150px] h-[300px] ml-3 sm:ml-0 rounded relative  hover:scale-115 duration-500'>
                <span className='text-[100px] absolute font-[900] mask-from-neutral-800 top-30'>5</span>
                <img className='rounded' src="/src/assets/5.webp" alt="postter" />
            </div>
            <div className='w-[150px] h-[300px] ml-3 sm:ml-0 rounded relative  hover:scale-115 duration-500'>
                <span className='text-[100px] absolute font-[900] mask-from-neutral-800 top-30'>6</span>
                <img className='rounded' src="/src/assets/6.webp" alt="postter" />
            </div>
            <div className='w-[150px] h-[300px] ml-3 sm:ml-0 rounded relative  hover:scale-115 duration-500'>
                <span className='text-[100px] absolute font-[900] mask-from-neutral-800 top-30'>7</span>
                <img className='rounded' src="/src/assets/7.webp" alt="postter" />
            </div>
            <div className='w-[150px] h-[300px] ml-3 sm:ml-0 rounded relative  hover:scale-115 duration-500'>
                <span className='text-[100px] absolute font-[900] mask-from-neutral-800 top-30'>8</span>
                <img className='rounded' src="/src/assets/8.webp" alt="postter" />
            </div>
            <div className='w-[150px] h-[300px] ml-3 sm:ml-0  rounded relative  hover:scale-115 duration-500'>
                <span className='text-[100px] absolute font-[900] mask-from-neutral-800 top-30'>9</span>
                <img className='rounded' src="/src/assets/9.webp" alt="postter" />
            </div>
            <div className='w-[150px] h-[300px] ml-3 sm:ml-0 rounded relative  hover:scale-115 duration-500'>
                <span className='text-[100px] absolute font-[900] mask-from-neutral-800 top-30'>10</span>
                <img className='rounded' src="/src/assets/10.webp" alt="postter" />
            </div>


        </Slider>
    );
}
