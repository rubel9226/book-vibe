import React from "react";
import { Link } from "react-router";
import { TfiLocationPin } from "react-icons/tfi";
import { MdOutlinePersonOutline } from "react-icons/md";
import { ImFilePdf } from "react-icons/im";

const ListedCard = ({ book }) => {
  // console.log(book)

  const {
    author,
    bookId,
    bookName,
    category,
    image,
    publisher,
    rating,
    review,
    tags,
    totalPages,
    yearsOfPublishing,
  } = book;




  return (
    <div className="mt-10">
        <div className="card card-side bg-base-100 shadow-sm">
            <figure className="py-10 px-15 bg-black/10 rounded-2xl">
            <img
                src={image} 
                alt="Movie" 
                className="max-h-40"
            />
            </figure>
            <div className="card-body space-y-3">
                <div className="space-y-2">
                    <h2 className="text-2xl font-bold">{bookName}</h2>
                    <p className="font-semibold">{author}</p>
                </div>
                <div className="flex gap-4">
                    <div className="flex">
                        <span className="font-bold">Tag</span>
                        <div>
                            {tags.map((tag, index) => (
                                <div key={index} className="badge text-green-500 bg-green-100 font-semibold ml-2">
                                    #{tag}
                                </div>
                            ))}
                        </div>
                    </div>
                    <p className="flex items-center gap-1"><TfiLocationPin /> Year of Publishing: {yearsOfPublishing}</p>
                </div>
                <div className="flex gap-4">
                    <div className="flex items-center gap-1"><MdOutlinePersonOutline /> Publisher: {publisher}</div>
                    <div className="flex items-center gap-1"><ImFilePdf /> Page: {totalPages}</div>
                </div>

                <div className="border-t pt-4 space-x-2">
                    <button className="btn text-blue-500 bg-blue-200  rounded-full">Category {category}</button>
                    <button className="btn text-orange-500 bg-orange-200  rounded-full">Rating: {rating}</button>
                    <Link to={`/book-details/${bookId}`} className="btn text-white bg-green-500  rounded-full">View Details</Link>
                </div>     
            </div>
        </div>
    </div>
  );
};

export default ListedCard;
