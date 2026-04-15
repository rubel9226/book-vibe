import React from "react";
import HeroImg from '../../assets/hero_img.jpg'
import HeroImg2 from '../../assets/pngwing 1.png'

const Banner = () => {
  return (
    <div>
      <div className="hero bg-base-200 min-h-[70vh] container mx-auto rounded-2xl my-8">
        <div className="hero-content flex-col md:flex-row-reverse w-full justify-between">
          <img
            src={HeroImg2}
            className="max-w-sm rounded-lg "
          />
          <div>
            <h1 className="text-5xl font-bold">Books to freshen up <br /> your bookshelf</h1>
            
            <button className="btn btn-success mt-4">View the List</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
