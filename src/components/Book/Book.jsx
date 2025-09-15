import React from 'react';
import { FaRegStar } from 'react-icons/fa';
import { Link } from 'react-router';

const Book = ({ singleBook }) => {
    // console.log(singleBook);
    const { bookId, bookName, image, yearOfPublishing, rating, category, tags, author } = singleBook;
    return (
        <Link to={`/bookDetails/${bookId}`}>
            <div className="card bg-base-100 w-96 shadow-sm mx-auto my-5">
                <figure className='w-3/5 mx-auto p-4 bg-slate-200'>
                    <img
                        src={image} className='w-40 h-50 rounded-md' />
                </figure>
                <div className="card-body">
                    <div className="flex justify-center gap-3">
                        {
                            tags.map((tag, index) => <button className='shadow-2xs p-1.5 rounded-md hover:bg-slate-100 font-mono text-green-600' key={index}>{tag}</button>)
                        }
                    </div>
                    <h2 className="card-title">
                        {bookName}
                        <div className="badge badge-secondary font-mono">{yearOfPublishing}</div>
                    </h2>
                    <p>By : {author}</p>
                    <div className="divider"></div>
                    <div className="flex justify-between -mt-5">
                        <div className="p-2 rounded-md hover:bg-slate-100">{category}</div>
                        <div className="p-2 rounded-md hover:bg-slate-100 flex items-center gap-1">
                            <span>{rating}</span>
                            <FaRegStar className='hover:text-red-400' />
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Book;