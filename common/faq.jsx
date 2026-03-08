import React, { useState } from 'react'
import { FaPlus } from 'react-icons/fa6'
import { ImCross } from 'react-icons/im'

export default function Faq() {
    const [understand, setunderstand] = useState(0)
    let faqdata = [

        {
            'Question': 'What is Netflix?',
            'Answer': 'Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devicesYou can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There always something new to discover, and new TV shows and movies are added every week!'
        },
        {
            'Question': 'How much does Netflix cost?',
            'Answer': 'Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649/month.'
        },
        {
            'Question': 'Where can i watch',
            'Answer': 'Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.You can also download your favourite shows with the iOS or Android app. Use downloads to watch while youre on the go and without an internet connection. Take Netflix with you anywhere.'
        },
        {
            'Question': 'How do i cancle',
            'Answer': 'Netflix is flexible. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.'
        },
        {
            'Question': 'What can i whtch on netflix?',
            'Answer': ' Netflix has an extensive library of feature films, documentaries, shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want. '
        },

        {
            'Question': 'Is Netflix good for kids?',
            'Answer': 'The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films in their own space.'

        }
    ]
    let Toggle = (index) => {
        setunderstand(understand === index ? 'understand' : index)
    }


    return (


        <div className='max-w-[1180px] border border-1  my-5 p-3 rounded'>
            

            {faqdata.map((value, index) => {
                return (
                    <div key={index} className='bg-neutral-800 px-4 py-1 my-3 hover:bg-neutral-900 hover:cursor-pointer '>
                        <div className='flex justify-between item-center py-2 duration-500 ease-in-out ' onClick={() => Toggle(index)} style={{ cursor: 'pointer' }}>

                            <h4 className=' text-white text-[22px] duration-500 ease-in-out '>{value.Question}</h4>
                           
                            {understand === index ?(
                            <span >
                               <ImCross className='text-[15px] text-white' />

                            </span>
                        ):<span >
                               <FaPlus className='text-[20px] text-white'  />
                            </span>}
                           
                        </div>
                      
                        {understand === index && (
                            <p className='text-white text-[20px] duration-500 ease-in-out '>{value.Answer}</p>
                        )}

                    </div>
                )
            })}


        </div>




    )
}
