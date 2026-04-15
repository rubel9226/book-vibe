import React from "react";
import { IoMenu } from "react-icons/io5";
import { RiMenu2Fill } from "react-icons/ri";
import { Link, NavLink } from "react-router";

const Navbar = () => {

    const links = (
    <>
      <li><NavLink to={'/'} className={({isActive}) => 
          `font-semibold mr-4 ${isActive ? 'text-green-500 border border-green-500' : ''}`}>Home</NavLink></li>
      <li><NavLink to={'/books'} className={({isActive}) => 
          `font-semibold mr-4 ${isActive ? 'text-green-500 border border-green-500' : ''}`}>Listed Books</NavLink></li>
      <li><NavLink to='/page-to-read' className={({isActive}) => 
          `font-semibold mr-4 ${isActive ? 'text-green-500 border border-green-500' : ''}`}>Page to Read</NavLink></li>
    </>
    );

  return (
    <nav className=" bg-base-100 shadow-sm ">
      <div className="navbar container mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost  md:hidden"
            >
              <RiMenu2Fill className="text-xl" />
            </div>
            <ul tabIndex="-1" className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow space-x-4" >
              {links}
            </ul>
          </div>
          <h2 className="text-xl font-bold">Book Vibe</h2>
        </div>
        <div className="navbar-center hidden md:flex">
          <ul className="menu menu-horizontal px-1">
            {links}
          </ul>
        </div>
        <div className="navbar-end gap-4">
          <button className="btn btn-success text-white">Success</button>
          <button className="btn btn-accent text-white">Success</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
