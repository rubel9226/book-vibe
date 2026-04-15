import React, { useContext, useEffect, useState } from 'react';
import { BookContext } from '../../Context/BooksContext';
import ListedCard from '../ui/ListedCard';

const ListedReadList = ({sortingType}) => {
    const {storedBooks} = useContext(BookContext);

    const [filterRedList, setFilterRedList] = useState(storedBooks);

    
    useEffect(() => {
        if(sortingType){
            if(sortingType == 'pages'){
                const sortedData = [...storedBooks].sort((a, b) => a.totalPages - b.totalPages);
                setFilterRedList(sortedData);
            }else if(sortingType === 'rating'){
                const sortedData = [...storedBooks].sort((a, b) => a.rating - b.rating)
                setFilterRedList(sortedData);
            }
        }
    }, [sortingType, storedBooks])


    if(filterRedList.length === 0){
        return (
           <div className='h-[50vh] mt-10 rounded-2xl bg-gray-100 flex items-center justify-center'>
                <h2 className='font-bold text-3xl'>No Wish List data found.</h2>
           </div> 
        )
    }

    return (
        <div>
            {
                filterRedList.map((book, index) => <ListedCard key={index} book={book} />)
            }
        </div>
    );
};

export default ListedReadList;