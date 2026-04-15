import React, { use } from 'react';
import { FaRegStar } from "react-icons/fa";
import BookCard from '../ui/bookCard';


const booksPromise = fetch('/booksData.json').then(res => res.json());


const AllBooks = () => {
    const books = use(booksPromise);
    // console.log(books)
    return (
        <div className='my-12 container mx-auto'>
            <h2 className="font-bold text-3xl text-center mb-10">All Books</h2>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-15'>
                {
                    books.map(book => <BookCard key={book.bookId} book={book} />)
                }
            </div>
        </div>
    );
};

export default AllBooks;