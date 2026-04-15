import React from 'react';


// read list book
const getAllReadFromLocalDB = () => {
    const allReadList = localStorage.getItem('readList');

    if(allReadList) return JSON.parse(allReadList);

    return [];
}
const addReadListToLocalDB = (book) => {
    const allBooks = getAllReadFromLocalDB();
    const isAlreadyExist = allBooks.find(bk => bk.bookId === book.bookId)
    if(!isAlreadyExist){
        // Ei data ta odcal db te add korte chai
        allBooks.push(book);
        localStorage.setItem('readList', JSON.stringify(allBooks))
    }
};


// wish list book
const getAllWishFromLocalDB = () => {
    const allWishList = localStorage.getItem('wishList');

    if(allWishList) return JSON.parse(allWishList);

    return [];
}
const addWishListToLocalDB = (book) => {
    const allBooks = getAllWishFromLocalDB();
    const isAlreadyExist = allBooks.find(bk => bk.bookId === book.bookId)
    if(!isAlreadyExist){
        // Ei data ta odcal db te add korte chai
        allBooks.push(book);
        localStorage.setItem('wishList', JSON.stringify(allBooks))
    }
};


export { getAllReadFromLocalDB, addReadListToLocalDB, getAllWishFromLocalDB,  addWishListToLocalDB };