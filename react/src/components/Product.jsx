

function Product(props) {
    const {image , title , price} = props


  return (
    <>
      <div className="max-w-[300px]">
        <div>
          <img src={image} alt="" />
        </div>
        <div>
          <p>{title}</p>
          <p>{price}</p>
        </div>
      </div>
    </>
  );
}

export default Product;
