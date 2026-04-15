import React, { Children, createContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { addReadListToLocalDB, addWishListToLocalDB, getAllReadFromLocalDB, getAllWishFromLocalDB } from '../utils/LocalDB';


export const BookContext = createContext();

const BookProvider = ({children}) => {
    const [storedBooks, setStoredBooks] = useState(getAllReadFromLocalDB);
    const [wishList, setWishList] = useState(getAllWishFromLocalDB);


    // useEffect(() => {
    //     const getReadListFromLocalDB = getAllReadFromLocalDB();
    //     console.log(getReadListFromLocalDB);
    //     setStoredBooks(getReadListFromLocalDB)
    // }, [])

    console.log(storedBooks)


    const handleMarkAsRead = (currentBook) => {
        // step 1: store book id orf store book object.
        // step 2 where to store
        // step 3: array of collection
        // step 4: if the book is already exist then show a alert or toast
        // step 5: if not then add the book in the array of collection.
        
        addReadListToLocalDB(currentBook);

        const isExistBook = storedBooks.find((book) => book.bookId === currentBook.bookId);
        if(isExistBook){
            toast.error('The book is already exist in read list.')
        }else{
            setStoredBooks([...storedBooks, currentBook])
            toast.success(<div><span className='font-bold text-green-500'>{currentBook.bookName}</span> is added to read list.</div>)
        }

        console.log(currentBook, storedBooks, 'currentBook');
    }   



    const handleWishList = (currentBook) => {

        addWishListToLocalDB(currentBook);

        const isExistInReadList = storedBooks.find(book => book.bookId === currentBook.bookId)
        if(isExistInReadList){
            toast.error('This book is already is read list.')
            return;
        }


        const isExistBook = wishList.find((book) => book.bookId === currentBook.bookId);
        if(isExistBook){
            toast.error('The book is already exist in wish list.')
        }else{
            setWishList([...wishList, currentBook])
            toast.success(<div><span className='font-bold text-green-500'>{currentBook.bookName}</span> is added to wish list.</div>)
        }
    }   


    const data ={
        storedBooks, 
        setStoredBooks, 
        handleMarkAsRead,
        wishList,
        setWishList,
        handleWishList 
    } 

    return (
        <BookContext.Provider value={data}>
            {children}
        </BookContext.Provider>
    )
};

export default BookProvider;