import mail from "../icons/icons-mail.svg";
import phone from "../icons/icons-phone.svg";

function Contact() {
  return (
    <>
      <div className="max-w-[1170px] m-auto pt-20">
        <div className="flex gap-x-3 pb-20">
          <p className="text-gray-400">Home</p>
          <p>/</p>
          <p>Contact</p>
        </div>
        <div className="flex gap-x-[30px]">
          <div className="px-[35px] pb-[51px] pt-10 border border-gray-100">
            <div className="max-w-[270px] ">
              <div className="pb-8 border-b">
                <div className="flex items-center gap-x-4 pb-6">
                  <img src={phone} alt="" />
                  <p>Call To Us</p>
                </div>
                <p className="pb-4">We are available 24/7, 7 days a week.</p>
                <p>Phone: +8801611112222</p>
              </div>
              <div className="pt-8">
                <div className="flex items-center gap-x-4 pb-6">
                  <img src={mail} alt="" />
                  <p>Write To US</p>
                </div>
                <p className="pb-4">
                  Fill out our form and we will contact you within 24 hours.
                </p>
                <p className="pb-4">Emails: customer@exclusive.com</p>
                <p>Emails: support@exclusive.com</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-y-8 py-10 px-8 border border-gray-100">
            <div className="flex gap-x-4">
              <input
                className="bg-gray-200 px-4 py-[13px] max-w-[235px]"
                placeholder="Your Name"
                type="text"
              />
              <input
                className="bg-gray-200 px-4 py-[13px] max-w-[235px]"
                placeholder="Your Email"
                type="text"
              />
              <input
                className="bg-gray-200 px-4 py-[13px] max-w-[235px]"
                placeholder="Your Phone"
                type="text"
              />
            </div>
            <textarea
              className="bg-gray-200 resize-none px-4 py-[13px] h-[200px]"
              placeholder="Your Message"
              name=""
              id=""
            ></textarea>
            <div className="flex justify-end">
              <button className=" max-w-[215px] text-white py-4 px-12 bg-red-500">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;
