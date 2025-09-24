import React, { FC } from "react";
import { IoMdCall, IoMdMail } from "react-icons/io";
import { AiOutlineGithub, AiOutlineInstagram, AiOutlineFacebook, AiOutlineTwitter } from "react-icons/ai";
import Link from "next/link";

const Contact: FC = () => {
  return (
    <div
      id="contact"
      className="flex flex-col justify-center items-center text-center min-h-[70vh] px-6"
    >
      <h1 className="text-4xl sm:text-5xl font-bold text-white">What's Next?</h1>
      <h2 className="text-2xl sm:text-3xl font-semibold text-indigo-400 mt-4">
        Get In Touch
      </h2>
      <p className="text-gray-300 mt-6 max-w-2xl leading-relaxed">
        I’m currently looking for a{" "}
        <span className="font-semibold text-white">remote job</span> or any new
        opportunities. <br />
        Whether you have a project to discuss or just want to say hi, my inbox
        is open for all!
      </p>

      {/* Contact Info */}
      <div className="mt-8 flex flex-col gap-4 text-white">
        <div className="inline-flex gap-2 items-center justify-center">
          <IoMdMail size={22} />
          <a
            href="mailto:mehtabmughal688@gmail.com"
            className="hover:text-indigo-400 transition"
          >
            mehtabmughal688@gmail.com
          </a>
        </div>
        <div className="inline-flex gap-2 items-center justify-center">
          <IoMdCall size={22} />
          <p>+92 327 3366851</p>
        </div>
      </div>

      {/* Social Links */}
      <div className="flex gap-6 mt-6 text-gray-300">
        <Link href="https://www.instagram.com/mamehtab714/">
          <AiOutlineInstagram size={30} className="hover:text-pink-500 transition" />
        </Link>
        <Link href="https://www.facebook.com/mehtab.mughal.9085/">
          <AiOutlineFacebook size={30} className="hover:text-blue-500 transition" />
        </Link>
        <Link href="https://x.com/fav_gorgu">
          <AiOutlineTwitter size={30} className="hover:text-blue-400 transition" />
        </Link>
        <Link href="https://github.com/mehtabhussain12">
          <AiOutlineGithub size={30} className="hover:text-white transition" />
        </Link>
      </div>

      {/* CTA Button */}
      <div className="mt-10">
        <a
          href="mailto:mehtabmughal688@gmail.com"
          className="bg-[#232732] text-white font-bold py-3 px-6 rounded-full shadow-custom hover:bg-gray-700 transition"
        >
          Say Hello 👋
        </a>
      </div>
    </div>
  );
};

export default Contact;
