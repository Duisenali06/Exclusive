import { useEffect, useState } from "react";
import dropDown from "../icons/DropDown.svg";
// import gamepad from "../images/gamepad.png";
import Operational from "./CRM/Operational";
import Collaborative from "./CRM/Collaborative";
import Analytical from "./CRM/Analytical";
import axios from "axios";
import Product from "./Product";

function Home() {
  const [active, SetActive] = useState(0);

  const [products , SetProducts] = useState([])

  const choose = [
    "Woman’s Fashion",
    "Men’s Fashion",
    "Electronics",
    "Home & Lifestyle",
    "Medicine",
    "Sports & Outdoor",
    "Baby’s & Toys",
    "Groceries & Pets",
    "Health & Beauty",
  ];

  // const components = [
  //   <Operational/>,
  //   <Analytical/>,
  //   <Collaborative/>

  // ]

  async function getUser() {
    try {
      const response = await axios.get("https://api.escuelajs.co/api/v1/products");
      SetProducts(response.data)
    } catch (error) {
      console.error(error);
    } 
  }

  const limit = products.slice(0,6)




  useEffect(() => {
    getUser()
  } , [])
  return (
    <>
      <div className="flex max-w-[1170px] m-auto gap-x-10 pt-10">
        <div className=" flex flex-col w-[220px] gap-y-4 ">
          {choose.map((prod, index) => (
            <a
              className="flex items-center"
              key={index}
              onClick={(event) => {
                event.preventDefault(), SetActive(index);
              }}
              href=""
            >
              {prod}{" "}
              <img
                className={active === index ? "pl-[50px]" : "hidden"}
                src={dropDown}
                alt=""
              />
            </a>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-x-5">
          {limit.map((data) => {
            return <Product key = {data.id} image = {data.images[0]} title = {data.title} price = {data.price} />
          }) }

          

          
        </div>
      </div>
    </>
  );
}

export default Home;
