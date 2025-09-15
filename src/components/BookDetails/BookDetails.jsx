import React from 'react';
import { FaRegStar } from 'react-icons/fa';
import { useLoaderData, useParams } from 'react-router';
import { addToStoredDB } from '../../utitlity/addToDb';
// import Swal from 'sweetalert2';
// import withReactContent from 'sweetalert2-react-content';
import { ToastContainer, toast } from 'react-toastify';


// const MySwal = withReactContent(Swal)


const BookDetails = () => {
    const { id } = useParams();
    const data = useLoaderData();
    const singleBook = data.find(book => book.bookId === parseInt(id));
    // console.log(singleBook);

    const { author, category, bookName, image, publisher, rating, review, tags, totalPages, yearOfPublishing } = singleBook;

    const handleWishList = id => {
        // 1. store with id
        // 2. where to store 
        // 3. array or collection 
        // 4. if book already exist then show a alert
        // 5. if book doesnot exist then push in the collection or array

        addToStoredDB(id);

        // sweetalert : 
        // MySwal.fire({
        //     position: "top-end",
        //     icon: "success",
        //     title: "Your work has been saved",
        //     showConfirmButton: false,
        //     timer: 1500
        // });

        // react tostify 
        toast("Book added to your wishlist!");

    }

    return (
        <div className="bg-gray-50 min-h-screen flex items-center justify-center p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full bg-white rounded-xl p-8 shadow-md">

                {/* Left Side - Image */}
                <div className="flex justify-center items-center">
                    <img
                        src={image}
                        alt="Book Cover"
                        className="w-full h-auto max-w-sm rounded-lg shadow-md"
                    />
                </div>

                {/* Right Side - Book Details */}
                <div className="space-y-4">
                    {/* Title */}
                    <h2 className="text-3xl font-bold">{bookName}</h2>
                    <p className="text-gray-700">
                        By : <span className="font-medium">{author}</span>
                    </p>
                    <p className="text-gray-700 font-medium">{category}</p>
                    <hr />

                    {/* Review */}
                    <div>
                        <p className="font-semibold">Review :</p>
                        <p className="text-gray-600 text-sm mt-1 leading-relaxed">{review}</p>
                    </div>

                    {/* Tags */}
                    <div className="flex gap-2">
                        {
                            tags.map((tag, index) => <span key={index} className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                                #{tag}
                            </span>)
                        }
                    </div>

                    {/* Book Info */}
                    <div className="text-gray-700 text-sm">
                        <div className="grid grid-cols-2 py-1">
                            <span className="font-medium">Number of Pages:</span>
                            <span className="font-bold">{totalPages}</span>
                        </div>
                        <div className="grid grid-cols-2 py-1">
                            <span className="font-medium">Publisher:</span>
                            <span className="font-bold">{publisher}</span>
                        </div>
                        <div className="grid grid-cols-2 py-1">
                            <span className="font-medium">Year of Publishing:</span>
                            <span className="font-bold">{yearOfPublishing}</span>
                        </div>
                        <div className="grid grid-cols-2 py-1">
                            <span className="font-medium">Rating:</span>
                            <span className="font-bold flex items-center gap-1.5">
                                <span>
                                    {rating}
                                </span>
                                <FaRegStar className='hover:text-red-400 mt-0.5' />
                            </span>
                        </div>
                    </div>


                    {/* Buttons */}
                    <div className="flex gap-4 pt-4">
                        <button className="px-6 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-100">
                            Read
                        </button>
                        <button
                            onClick={() => handleWishList(id)}
                            className="px-6 py-2 bg-teal-500 text-white font-medium rounded-lg hover:bg-teal-600">
                            Wishlist
                        </button>
                    </div>
                </div>
            </div>
            {/* ToastContainer  */}
            <ToastContainer />
        </div>


    );
};

export default BookDetails;