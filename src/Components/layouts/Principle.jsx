import React from "react";
import Container from "../Container";
import Images from "../Images";
import safety from "/src/assets/Safety.png";
import sustainability from "/src/assets/sustainability.png";
import { Link } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const Principle = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    cssEase: "ease-in-out",
  };
  return (
    <div className="py-16">
      <Container>
        <div className="text-center pb-16">
          <p className="font-pop font-normal text-xl text-[#00B200] leading-5.5">
            Why Lime
          </p>
          <h2 className="font-pop font-normal text-[40px] text-black leading-14">
            Our Core Principles
          </h2>
        </div>
        <Slider {...settings} className={"-mx-3 principleSlider"}>
          <div className="px-2">
            <Images imgSrc={safety} />
            <Link to={"/"}>
              <p
                className="inline-block pt-7 font-pop font-normal text-xl text-black leading-7 relative
  after:content-['']
  after:block
  after:absolute after:left-0 after:bottom-1
  after:h-px after:bg-black
  after:w-0 after:transition-all after:duration-300
  hover:after:w-full"
              >
                Safety
              </p>
            </Link>
          </div>
          <div className="px-2">
            <Images imgSrc={sustainability} />
            <Link to={"/"}>
              <p className="inline-block pt-7 font-pop font-normal text-xl text-black leading-7 relative after:absolute after:content-[''] after:w-0 after:h-px after:left-0 after:bottom-1 after:bg-black after:duration-300 hover:after:w-full">
                Sustainability
              </p>
            </Link>
          </div>
          <div className="px-2">
            <Images imgSrc={safety} />
            <Link to={"/"}>
              <p className="inline-block pt-7 font-pop font-normal text-xl text-black leading-7 relative after:absolute after:content-[''] after:w-0 after:h-px after:left-0 after:bottom-1 after:bg-black after:duration-300 hover:after:w-full">
                Safety
              </p>
            </Link>
          </div>
          <div className="px-2">
            <Images imgSrc={sustainability} />
            <Link to={"/"}>
              <p className="inline-block pt-7 font-pop font-normal text-xl text-black leading-7 relative after:absolute after:content-[''] after:w-0 after:h-px after:left-0 after:bottom-1 after:bg-black after:duration-300 hover:after:w-full">
                Sustainability
              </p>
            </Link>
          </div>
          <div className="px-2">
            <Images imgSrc={safety} />
            <Link to={"/"}>
              <p className="inline-block pt-7 font-pop font-normal text-xl text-black leading-7 relative after:absolute after:content-[''] after:w-0 after:h-px after:left-0 after:bottom-1 after:bg-black after:duration-300 hover:after:w-full">
                Safety
              </p>
            </Link>
          </div>
          <div className="px-2">
            <Images imgSrc={sustainability} />
            <Link to={"/"}>
              <p className="inline-block pt-7 font-pop font-normal text-xl text-black leading-7 relative after:absolute after:content-[''] after:w-0 after:h-px after:left-0 after:bottom-1 after:bg-black after:duration-300 hover:after:w-full">
                Sustainability
              </p>
            </Link>
          </div>
          <div className="px-2">
            <Images imgSrc={safety} />
            <Link to={"/"}>
              <p className="inline-block pt-7 font-pop font-normal text-xl text-black leading-7 relative after:absolute after:content-[''] after:w-0 after:h-px after:left-0 after:bottom-1 after:bg-black after:duration-300 hover:after:w-full">
                Safety
              </p>
            </Link>
          </div>
        </Slider>
      </Container>
    </div>
  );
};

export default Principle;
