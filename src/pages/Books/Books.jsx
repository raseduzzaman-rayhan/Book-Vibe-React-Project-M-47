// import React, { useEffect, useState } from 'react';
import Book from '../../components/Book/Book';

const Books = ({ booksData }) => {

    // const [books, setBooks] = useState([]);

    // useEffect(() => {
    //     fetch('booksData.json')
    //         .then(res => res.json())
    //         // .then(data => console.log(data))
    //         .then(data => setBooks(data))
    // }, []);

    return (
        <div>
            <div className="p-5">
                <h1 className='text-4xl font-bold text-center'>Books</h1>
            </div>
            <div className="grid grid-cols-3 gap-3 px-5">
                {
                    booksData.map((singleBook) => <Book key={singleBook.bookId} singleBook={singleBook}></Book>)
                }
            </div>
        </div>
    );
};

export default Books;