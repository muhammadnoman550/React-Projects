import React , {useState} from 'react'
import background_img from "../assets/Service 24_7-pana 1.png";
import { MdMessage } from "react-icons/md";
import { HiPhone } from "react-icons/hi2";
import { HiOutlineMail } from "react-icons/hi";

const Left_content = () => {
  
  const [user, setuser] = useState({
    name:'',
    email:'',
    text:''
  });
  const handleSubmit =(e)=>{
    e.preventDefault();
    console.log('Form sumitted',user);
    alert(`Thank you for ${user.name}! Your message has been sent.`)


  }

  return (
    <section className="max-w-[1160px] px-6 py-10 mx-auto ">
      <div className="max-w-[975px] mb-5  ">
        <h1 className="text-4xl md:text-5xl uppercase font-extrabold tracking-tight mb-5 ">
          Contact Us
        </h1>
        <p className="text-sm md:text-base text-gray-600 leading-relaxed ">
          LET’S CONNECT: WE’RE HERE TO HELP, AND WE’D LOVE TO HEAR FROM YOU!
          WHETHER YOU HAVE A QUESTION, COMMENT, OR <br />
          JUST WANT TO CHAT , YOU CAN REACH OUT TO US THROUGH THE CONTACT FORM
          OF THIS PAGE, OR BY PHONE, EMAIL, OR <br />
          SOCIAL MEDIA.{" "}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-between gap-10  ">
        <div className="w-full lg:w-1/2 flex flex-col ">
          <div className=" flex flex-col sm:flex-row gap-5 mb-3 ">
            <button className="flex-3 bg-black text-white border-2 px-3 py-2 text-sm font-semibold flex justify-center items-center gap-2 transition hover:bg-gray-500 cursor-pointer rounded ">
              <MdMessage className="text-lg" /> VIA SUPPORT CHAT{" "}
            </button>
            <button className="flex-3 bg-black text-white border-2 px-3 py-2  flex justify-center items-center gap-2 text-sm font-semibold hover:bg-gray-500 cursor-pointer transition rounded">
              <HiPhone className="text-lg" /> VIA Call{" "}
            </button>
          </div>

          <button
            type="button"
            className="w-full border border-black text-black py-2.5 px-4 rounded font-bold text-sm flex justify-center items-center gap-2 hover:bg-gray-500 cursor-pointer"
          >
            <HiOutlineMail />
            VIA EMAIL FORM
          </button>
          <form onSubmit={handleSubmit} className="flex flex-col mt-2 gap-5" action="/">
            <div className="relative">
              <label
                htmlFor="name"
                className="absolute text-sm bg-white text-black -top-1.5 left-3 px-1.5 font-bold"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                value={user.name}
                onChange={(e)=> setuser ({
                  ...user,name:e.target.value
                }
      
                )}
                className="w-full h-11 border border-gray-500 rounded px-3.5 text-sm focus:outline-none focus:border-black"
              />
            </div>

            <div className="relative">
              <label
                htmlFor="email"
                className="absolute bg-white text-black text-sm -top-1.5 left-3 px-1.5 font-bold"
              >
                Email
              </label>
              <input
                type="text"
                id="email"
                value={user.text}
                onChange={(e)=> setuser({
                  ...user,text:e.target.value
                })}
                className="w-full h-11 border border-gray-500 rounded px-3.5 text-sm focus:outline-none focus:border-black"
              />
            </div>

            <div className="relative">
              <label
                htmlFor="text-area"
                className="absolute bg-white text-black text-sm -top-1.5 left-3 px-1.5 font-bold"
              >
                Text
              </label>
              <textarea
                rows={4}
                required
                id="text"
                className="w-full border border-gray-500 p-3.5 text-sm focus:outline-none focus:border-black resize-none"
              ></textarea>
            </div>

            <div className="flex justify-end">
              <button className="bg-black text-white px-14 py-3 rounded text-sm font-semibold uppercase cursor-pointer hover:bg-gray-500 transition ">
                Submit
              </button>
            </div>
          </form>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center ">
          <img src={background_img} alt="24/7 Customer Support" className="w-full mx-w-[480px] h-auto object-contain" />
        </div>
      </div>
    </section>
  );
};

export default Left_content;
