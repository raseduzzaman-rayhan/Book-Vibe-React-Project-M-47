import React from 'react';
import banner from '../../assets/books.jpg'

const Banner = () => {
    return (
        <div className="px-5">
            <div className='flex justify-between items-center p-10'>
                <div className="w-1/2">
                    <h1 className='text-5xl font-bold mb-3'>Books to freshen up <br /> your bookshelf</h1>
                    <button className='hover:animate-pulse mt-3 btn bg-[#23BE0A] text-white hover:bg-[#1c8d0a]'>View The List</button>
                </div>
                <div className="">
                    <img src={banner} className='rounded-xl' />
                </div>
            </div>
        </div>
    );
};

export default Banner;