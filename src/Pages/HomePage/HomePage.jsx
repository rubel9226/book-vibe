import React from 'react';
import Banner from '../../Components/HomePage/Banner';
import AllBooks from '../../Components/HomePage/AllBooks';
import { BookContext } from '../../Context/BooksContext';




const HomePage = () => {

    return (
        <div>
            <Banner />
            <AllBooks />
        </div>
    );
};

export default HomePage;