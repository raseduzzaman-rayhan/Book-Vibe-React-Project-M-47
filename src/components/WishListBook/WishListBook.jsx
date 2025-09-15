import React from 'react';
import { Link } from 'react-router';

const WishListBook = ({ book }) => {
    const { bookId, author, category, bookName, image, publisher, rating, tags, totalPages, yearOfPublishing } = book;

    return (


        <div className="flex gap-6 border rounded-2xl p-5 shadow-sm bg-white">
            {/* Book Image */}
            <div className="w-32 h-40 flex-shrink-0">
                <img
                    src={image}
                    alt={bookName}
                    className="w-full h-full object-cover rounded-md"
                />
            </div>

            {/* Book Details */}
            <div className="flex flex-col justify-between w-full">
                {/* Title & Author */}
                <div>
                    <h2 className="text-xl font-semibold">{bookName}</h2>
                    <p className="text-sm text-gray-600">By : {author}</p>
                </div>

                {/* Tags */}
                <div className="flex gap-2 my-2">
                    {tags.map((tag, index) => (
                        <span
                            key={index}
                            className="text-green-600 bg-green-100 px-3 py-1 text-xs rounded-md font-medium"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>

                {/* Info Row */}
                <div className="flex flex-wrap gap-6 text-sm text-gray-700">
                    <p>📅 Year of Publishing: {yearOfPublishing}</p>
                    <p>🏢 Publisher: {publisher}</p>
                    <p>📖 Page {totalPages}</p>
                </div>

                <hr className="my-3" />

                {/* Footer Row */}
                <div className="flex justify-between items-center">
                    <div className="flex gap-3">
                        <span className="text-blue-500 bg-blue-100 px-4 py-1 rounded-full text-sm font-medium">
                            Category: {category}
                        </span>
                        <span className="text-orange-500 bg-orange-100 px-4 py-1 rounded-full text-sm font-medium">
                            Rating: {rating}
                        </span>
                    </div>
                    <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-full text-sm font-medium">
                        <Link to={`/bookDetails/${bookId}`}>
                            View Details
                        </Link>
                    </button>
                </div>
            </div>
        </div>

    );
};

export default WishListBook;