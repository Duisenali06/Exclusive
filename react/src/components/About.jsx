import { useState } from "react";
import about from "../images/about.png";
import firstLogo from "../icons/icon_shop.svg";
import secondLogo from "../icons/Icon-Moneybag.svg";
import thirdLogo from "../icons/Icon-Sale.svg";
import fourthLogo from "../icons/Icon-Shopping bag.svg";
import Card from "./Card";

function About() {
  const [active, SetActive] = useState(1);

  const cards = [
    { logo: firstLogo, price: "10.5k", title: "Sallers active our site" },
    { logo: secondLogo, price: "33k", title: "Mopnthly Produduct Sale"},
    { logo: thirdLogo, price: "45.5k", title: "Customer active in our site"},
    { logo: fourthLogo, price: "25k", title: "Anual gross sale in our site"},
  ];

  return (
    <>
      <div className="relative pb-[276px]">
        <div className="max-w-[1170px] m-auto pt-20">
          <div className="flex gap-x-3 pb-45">
            <p className="text-gray-400">Home</p>
            <p>/</p>
            <p>About</p>
          </div>
          <div className="max-w-[525px]">
            <h1 className="text-[64px] font-medium pb-10">Our Story</h1>
            <p className="pb-6">
              Launced in 2015, Exclusive is South Asia’s premier online shopping
              makterplace with an active presense in Bangladesh. Supported by
              wide range of tailored marketing, data and service solutions,
              Exclusive has 10,500 sallers and 300 brands and serves 3 millioons
              customers across the region.
            </p>
            <p>
              Exclusive has more than 1 Million products to offer, growing at a
              very fast. Exclusive offers a diverse assotment in categories
              ranging from consumer.
            </p>
          </div>
        </div>
        <img className="absolute right-0 top-[150px]" src={about} alt="" />
      </div>
      <div className="flex max-w-[1170px] m-auto gap-x-[30px]">
        {cards.map((card , index) => (
            <Card  key={index} index={index} onClick={() => SetActive(index)} active = {active}             logo= {card.logo} price = {card.price} title = {card.title} />

        ))}
      </div>
    </>
  );
}

export default About;
