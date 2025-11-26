// import { useState } from "react";
import cart from "../icons/Cart.svg";
import like from "../icons/Wishlist.svg";
import glass from "../icons/glass.svg";
import { Link, NavLink } from "react-router"

function Header() {
//   const [active, SetActive] = useState(0);

  const navigation = [
    {
      name: "Home",
      path: "/",
    },
    {name: "Contact",
      path: "/contact",},
    {name: "About",
      path: "/about",},
    {name: "SignUp",
      path: "/signup",}
  ];

  return (
    <>
      <header className="pb-4 border-b border-gray-300">
        <div className="div">
          <p className="flex justify-center py-3 bg-black text-white">
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
          </p>
        </div>
        <div className="flex max-w-[1170px] m-auto pt-[50px]">
          <NavLink to={'/'} className="pr-[190px] font-bold text-2xl">Exclusive</NavLink>

          <nav className="flex gap-x-12 pr-[148px] items-center">
            {navigation.map((nav) => (
              <NavLink
                key={nav.name}
                to={nav.path}
                className={({ isActive }) => isActive ? "border-b font-bold" : "border-0"}
                
              >
                {nav.name}
              </NavLink>
            ))}

            {/* <a href="/">Home</a>
                    <a href="/">Contact</a>
                    <a href="/">About</a>
                    <a href="/">Sing Up</a> */}
          </nav>
          <div className="flex ml-auto items-center">
            <div className="relative">
              <input
                className=" w-[250px] px-5 py-2 bg-gray-100"
                placeholder="What are you looking for? "
                type="text"
              />
              <img className="absolute right-3 top-2" src={glass} alt="" />
            </div>
            <a className="pl-6 pr-4" href="">
              <img src={like} alt="" />
            </a>
            <a href="">
              <img src={cart} alt="" />
            </a>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
