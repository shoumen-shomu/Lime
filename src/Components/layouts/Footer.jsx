import React from "react";
import Images from "../Images";
import footerlogo from "/src/assets/footerLogo.png";
import Flex from "../Flex";
import {
  FaTwitter,
  FaLinkedinIn,
  FaFacebookF,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";
import { Link, Links } from "react-router-dom";

const Footer = () => {
  return (
    <div className="bg-[#000000] pt-20 pb-14 px-20">
      <Flex className={"gap-x-65 items-start "}>
        <Link to={"/"}>
          <div className="w-20%">
            <Images imgSrc={footerlogo} />
          </div>
        </Link>
        <div className="w-20%">
          <h3 className="text-white py-7">Join Us</h3>
          <ul className="">
            <li className="font-pop font-normal text-sm text-[#939292] leading-5.5 pb-5">
              Careers
            </li>
            <li className="font-pop font-normal text-sm text-[#939292] leading-5.5 pb-5">
              Lime Times Blog
            </li>
            <li className="font-pop font-normal text-sm text-[#939292] leading-5.5 pb-5">
              Press
            </li>
            <li className="font-pop font-normal text-sm text-[#939292] leading-5.5 pb-5">
              Partners
            </li>
          </ul>
        </div>
        <div className="w-20%">
          <h3 className="text-white py-7">About</h3>
          <ul className="">
            <li className="font-pop font-normal text-sm text-[#939292] leading-5.5 pb-5">
              Community
            </li>
            <li className="font-pop font-normal text-sm text-[#939292] leading-5.5 pb-5">
              E-Bike
            </li>
            <li className="font-pop font-normal text-sm text-[#939292] leading-5.5 pb-5">
              E-Scooter
            </li>
            <li className="font-pop font-normal text-sm text-[#939292] leading-5.5 pb-5">
              Sustainability
            </li>
            <li className="font-pop font-normal text-sm text-[#939292] leading-5.5 pb-5">
              Innovation
            </li>
            <li className="font-pop font-normal text-sm text-[#939292] leading-5.5 pb-5">
              Safety
            </li>
          </ul>
        </div>
        <div className="w-20%">
          <h3 className="text-white py-7">Programs</h3>
          <ul className="">
            <li className="font-pop font-normal text-sm text-[#939292] leading-5.5 pb-5">
              Advertise
            </li>
            <li className="font-pop font-normal text-sm text-[#939292] leading-5.5 pb-5">
              Lime Access
            </li>
            <li className="font-pop font-normal text-sm text-[#939292] leading-5.5 pb-5">
              Lime Hero
            </li>
            <li className="font-pop font-normal text-sm text-[#939292] leading-5.5 pb-5">
              Lime Assist
            </li>
            <li className="font-pop font-normal text-sm text-[#939292] leading-5.5 pb-5">
              Insurance
            </li>
            <li className="font-pop font-normal text-sm text-[#939292] leading-5.5 pb-5">
              Our Cities
            </li>
          </ul>
        </div>
        <div className="pt-7 w-40%">
          <p className="font-pop font-normal text-xl text-[#939292] leading-7 pb-10">
            Find Location
          </p>
          <p className="font-pop font-normal text-xl text-[#939292] leading-7 pb-10">
            Get help
          </p>
          <p className="font-pop font-normal text-xl text-[#939292] leading-7 pb-10">
            Sitemap
          </p>
          <div className="flex gap-x-4">
            <div className="w-8 h-8 rounded-[50%] bg-white relative">
              <FaTwitter className="absolute top-[50%] left-[50%] translate-[-50%]" />
            </div>
            <div className="w-8 h-8 rounded-[50%] bg-white relative ">
              <FaFacebookF className="absolute top-[50%] left-[50%] translate-[-50%]" />
            </div>
            <div className="w-8 h-8 rounded-[50%] bg-white relative ">
              <FaLinkedinIn className="absolute top-[50%] left-[50%] translate-[-50%]" />
            </div>
            <div className="w-8 h-8 rounded-[50%] bg-white relative ">
              <FaYoutube className="absolute top-[50%] left-[50%] translate-[-50%]" />
            </div>
            <div className="w-8 h-8 rounded-[50%] bg-white relative ">
              <FaInstagram className="absolute top-[50%] left-[50%] translate-[-50%]" />
            </div>
          </div>
        </div>
      </Flex>
      
    </div>
  );
};

export default Footer;
