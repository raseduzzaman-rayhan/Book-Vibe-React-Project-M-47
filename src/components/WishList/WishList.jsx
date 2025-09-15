import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../../utitlity/addToDb';
import WishListBook from '../WishListBook/WishListBook';

const WishList = () => {

    const [wishList, setWishList] = useState([]);
    const [sort, setSort] = useState("");

    const data = useLoaderData();
    // console.log(data);

    useEffect(() => {
        const storedBookData = getStoredBook();
        // console.log(storedBookData);
        const convertedStoredBooks = storedBookData.map(id => parseInt(id));
        // console.log(convertedStoredBooks);
        const myWishList = data.filter(book => convertedStoredBooks.includes(book.bookId));
        // console.log(myWishList);
        setWishList(myWishList);
    }, []);
    const handleSort = (type) => {
        setSort(type)
        if (type === "Pages") {
            const sortedByPage = [...wishList].sort((a, b) => a.totalPages - b.totalPages);
            setWishList(sortedByPage);
        }
        if (type === "Ratings") {
            const sortedByRatings = [...wishList].sort((a, b) => b.rating - a.rating);
            setWishList(sortedByRatings)
        }
    }

    return (
        <div className="max-w-6xl mx-auto">
            <div className="p-8 text-center bg-slate-300 mb-3 rounded-md">
                <h2 className='text-5xl font-bold mb-3'>Books</h2>
            </div>
            <div className="flex justify-center items-center">
                <details className="dropdown">
                    <summary className="btn m-1 text-center w-52">
                        Sort By : {sort ? sort : ""}
                    </summary>
                    <ul className="menu dropdown-content bg-base-100 rounded-box z-10 w-52 p-2 shadow-sm text-center">
                        <li><button onClick={() => handleSort("Pages")}>Pages</button></li>
                        <li><button onClick={() => handleSort("Ratings")}>Ratings</button></li>
                    </ul>
                </details>
            </div>

            <div className="">
                <Tabs>
                    <TabList>
                        <Tab>WishList</Tab>
                        <Tab>ReadList</Tab>
                    </TabList>

                    <TabPanel>
                        <h2>Book To WishList : {wishList.length}</h2>

                        <div className="max-w-6xl mx-auto my-5 grid grid-cols-1 gap-3">
                            {
                                wishList.map(book => <WishListBook book={book}></WishListBook>)
                            }
                        </div>
                    </TabPanel>
                    <TabPanel>
                        <h2>Book to ReadList</h2>
                    </TabPanel>
                </Tabs>
            </div>
        </div>
    );
};

export default WishList;