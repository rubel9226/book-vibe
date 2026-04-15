import React, { use, useContext, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { BookContext } from '../../Context/BooksContext';


const BookDetails = () => {
    const books = useLoaderData();
    const { bookId } = useParams();

    const expectedBooks = books.find((book) => book.bookId == bookId);
    const {author, bookName, category, image, publisher, rating, review, tags, totalPages, yearOfPublishing} = expectedBooks; 



    const {handleMarkAsRead } = useContext(BookContext);
    // console.log(handleMarkAsRead, 'bookContext')


    const {handleWishList} = useContext(BookContext);
    // console.log(handleWishList, 'wishList')

    return (

        <div className='container mx-auto'>
            <div className="card lg:card-side bg-base-100 ">
                <figure className='p-20 bg-[#131313]/5 rounded-2xl'>
                    <img
                    src={image} alt="Album" 
                    className='max-h-100 w-auto' />
                </figure>

                <div className="card-body flex-1 space-y-6">

                    <div className='space-y-4'>
                        <h2 className="card-title text-4xl">{bookName}</h2>
                        <p className='text-[20px] font-medium'>By: {author}</p>
                    </div>
                    <div>
                        <p className='text-[20px] border-y py-4 border-black/20 font-medium'>{category}</p>
                    </div>
                    <div>
                        <p><span className='font-black'>Review: </span>{review}</p>
                    </div>
                    <div>
                        Tag
                        {tags.map((tag, index) => (
                            <div key={index} className="badge text-green-500 bg-green-100 font-semibold mr-4">
                                {tag}
                            </div>
                        ))}
                    </div>
                    <div className='border-t border-black/20'>
                        <p className='w-40 flex justify-between'>Number of Page: <span className='font-bold'>{totalPages}</span> </p>
                        <p>Publisher: <span className='font-bold'>{publisher}</span> </p>
                        <p>Year of Publishing: <span className='font-bold'>{yearOfPublishing}</span> </p>
                        <p>Rating: <span className='font-bold'>{rating}</span> </p>
                    </div>
                    <div className="card-actions justify-start mt-2">
                        <button className="btn btn-outline" onClick={() => handleMarkAsRead(expectedBooks)}>Mark as Read</button>
                        <button className="btn btn-primary" onClick={() => handleWishList(expectedBooks)}>Add to Wishlist</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;