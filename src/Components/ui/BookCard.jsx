import React from "react";
import { FaRegStar } from "react-icons/fa";
import { Link } from "react-router";

const BookCard = ({book}) => {
    const {bookId, image, bookName, category, rating, review, author, publisher, tags} = book;



  return (
    <>
      <Link to={`/book-details/${bookId}`} key={bookId} className="card bg-base-100 shadow-sm">
        <figure className="p-6 bg-[#F3F3F3] rounded-2xl">
          <img src={image} className=" max-h-55 rounded-xl" alt="Shoes" />
        </figure>
        <div className="card-body">
          <div className="">
            {tags.map((tag, index) => (
              <div key={index} className="badge text-green-500 bg-green-100 font-semibold mr-4">
                {tag}
              </div>
            ))}
          </div>
          <h2 className="card-title text-2xl font-bold">{bookName}</h2>
          <p>{author}</p>
          <div className="card-actions justify-between border-t border-dashed border-gray-400 py-4">
            <div className="font-semibold">{category}</div>
            <div className="font-semibold flex gap-2 items-center">
              {rating} <FaRegStar />{" "}
            </div>
          </div>
        </div>
      </Link>
    </>
  );
};

export default BookCard;
