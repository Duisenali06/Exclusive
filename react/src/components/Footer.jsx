function Footer() {
  

  return (
    <>
      <footer className="mt-20 bg-black text-white">
        <div className=" max-w-[1170px] m-auto flex justify-center gap-x-[87px] pt-20 pb-20">
          <div className="flex flex-col gap-y-6">
            <p>Exclusive</p>
            <p>Subscribe</p>
            <p>Get 10% off your first order</p>
            <input placeholder="Enter your email" type="text" name="" id="" />
          </div >
          <div className="flex flex-col gap-y-6">
            <p>Support</p>
            <p>111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</p>
            <p>exclusive@gmail.com</p>
            <p>+88015-88888-9999</p>
          </div>
          <div className="flex flex-col gap-y-6">
            <p>Account</p>
            <p>My Account</p>
            <p>Login / Register</p>
            <p>Cart</p>
            <p>Wishlist</p>
            <p>Shop</p>
          </div>
          <div></div>
          <div></div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
