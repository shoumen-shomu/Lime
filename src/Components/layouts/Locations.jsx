import Container from "../Container";
import Images from "../Images";
import newyork from "/src/assets/newyork.png";
import san from "/src/assets/sanfransisco.png";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const Locations = () => {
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
    <div className="pb-20">
      <Container>
        <div className="text-center  pt-20 pb-16">
          <p className="font-pop font-normal text-xl text-[#00B200] leading-5.5">
            The App
          </p>
          <h2 className="font-pop font-normal text-[40px] text-black leading-14">
            How to Lime
          </h2>
        </div>
        <Slider {...settings} className={"-mx-3 locationSlider"}>
          <div className="px-2">
            <Images imgSrc={newyork} />
            <Link to={"/"}>
              <div className="flex items-center gap-x-1.5 pt-7 ">
                <p
                  className="inline-block font-pop font-normal text-xl text-black leading-7 relative after:content-[''] 
        after:absolute after:left-0 after:bottom-1
        after:w-0 after:h-px after:bg-black 
         after:duration-300
        hover:after:w-full"
                >
                  {" "}
                  New York{" "}
                </p>
                <FaArrowRight />
              </div>
            </Link>
          </div>
          <div className="px-2">
            <Images imgSrc={san} />
            <Link to={"/"}>
              <div className="flex items-center gap-x-1.5 pt-7 ">
                <p
                  className="inline-block font-pop font-normal text-xl text-black leading-7 relative after:content-[''] 
        after:absolute after:left-0 after:bottom-1
        after:w-0 after:h-px after:bg-black 
         after:duration-300 
        hover:after:w-full"
                >
                  {" "}
                  San Francisco{" "}
                </p>
                <FaArrowRight />
              </div>
            </Link>
          </div>
          <div className="px-2">
            <Images imgSrc={newyork} />
            <Link to={"/"}>
              <div className="flex items-center gap-x-1.5 pt-7 ">
                <p
                  className="inline-block font-pop font-normal text-xl text-black leading-7 relative after:content-[''] 
        after:absolute after:left-0 after:bottom-1
        after:w-0 after:h-px after:bg-black 
         after:duration-300 
        hover:after:w-full"
                >
                  {" "}
                  New York{" "}
                </p>
                <FaArrowRight />
              </div>
            </Link>
          </div>
          <div className="px-2">
            <Images imgSrc={san} />
            <Link to={"/"}>
              <div className="flex items-center gap-x-1.5 pt-7 ">
                <p
                  className="inline-block font-pop font-normal text-xl text-black leading-7 relative after:content-[''] 
        after:absolute after:left-0 after:bottom-1
        after:w-0 after:h-px after:bg-black 
         after:duration-300 
        hover:after:w-full"
                >
                  {" "}
                  San Francisco{" "}
                </p>
                <FaArrowRight />
              </div>
            </Link>
          </div>
          <div className="px-2">
            <Images imgSrc={newyork} />
            <Link to={"/"}>
              <div className="flex items-center gap-x-1.5 pt-7 ">
                <p
                  className="inline-block font-pop font-normal text-xl text-black leading-7 relative after:content-[''] 
        after:absolute after:left-0 after:bottom-1
        after:w-0 after:h-px after:bg-black 
         after:duration-300 
        hover:after:w-full"
                >
                  {" "}
                  San Francisco{" "}
                </p>
                <FaArrowRight />
              </div>
            </Link>
          </div>
        </Slider>
      </Container>
    </div>
  );
};

export default Locations;
