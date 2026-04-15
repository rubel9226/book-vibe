import React, { useContext, useEffect, useState } from 'react';
import { BookContext } from '../../Context/BooksContext';
import ListedCard from '../ui/ListedCard';

const ListedWishList = ({sortingType}) => {
    const { wishList } = useContext(BookContext);
    
        const [filterWishList, setFilterWishList] = useState(wishList);
    
        
        useEffect(() => {
            if(sortingType){
                if(sortingType == 'pages'){
                    const sortedData = [...wishList].sort((a, b) => a.totalPages - b.totalPages);
                    setFilterWishList(sortedData);
                }else if(sortingType === 'rating'){
                    const sortedData = [...wishList].sort((a, b) => a.rating - b.rating)
                    setFilterWishList(sortedData);
                }
            }
        }, [sortingType, wishList])

    if(filterWishList.length === 0){
        return (
           <div className='h-[50vh] bg-gray-100 flex items-center justify-center'>
                <h2 className='font-bold text-3xl'>No Wish List data found.</h2>
           </div> 
        )
    }

    return (
        <div>
            {
                filterWishList.map(book => <ListedCard book={book}  />)
            }
        </div>
    );
};

export default ListedWishList;