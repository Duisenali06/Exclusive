function Card(props) {
  const { logo, price, title, onClick, index, active } = props;
  return (
    <>
      <div
        onClick={onClick}
        className={
          (active === index ? "bg-red-500 text-white" : "bg-white text-black ") +
          " w-[270px] flex flex-col items-center  border"
        }
      >
        <div className="border-8 border-gray-400 rounded-full mt-[30px] mb-6">
          <img
            className="w-20 h-20 bg-white border-4 border-white rounded-full"
            src={logo}
            alt=""
          />
        </div>
        <p className="font-bold text-3xl">{price}</p>
        <p className="mb-[30px] bt-3">{title}</p>
      </div>
    </>
  );
}

export default Card;
