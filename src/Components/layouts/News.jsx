import React from "react";
import Container from "../Container";
import Flex from "../Flex";
import Images from "../Images";
import blogOne from "/src/assets/blogOne.png";
import blogTwo from "/src/assets/blogTwo.png";
import blogThree from "/src/assets/blogThree.png";
import Button from "../Button";



const News = () => {
  return (
    <div className="py-16 bg-[#1E1E1E]">
      <Container>
        <div className="text-center pb-16">
          <p className="font-pop font-normal text-xl text-[#00B200] leading-5.5">
            Lime Times Blog
          </p>
          <h2 className="font-pop font-normal text-[40px] text-white leading-14">
            Our Latest News
          </h2>
        </div>
        <Flex>
          <div className="w-1/3">
            <Images className={"rounded-[15px]"} imgSrc={blogOne} />
            <div className="pt-6 pb-8">
              <p className="font-pop font-bold text-[16px] text-[#00DD00] leading-6">
                Sustainability
              </p>
              <h5 className="w-91.75 font-pop font-normal text-[28px] text-white leading-11 pt-0.5 pb-5 ">
                With Our Industry-Leading Net-Zero Target Validated Our Hard
                Work Continues
              </h5>
              <p className="font-pop font-normal text-[16px] text-white leading-7">by Andrew Savage | January 16, 2024</p>
            </div>
          </div>
          <div className="w-1/3">
            <Images className={"rounded-[15px]"} imgSrc={blogTwo} />
            <div className="pt-6 pb-8">
              <p className="font-pop font-bold text-[16px] text-[#00DD00] leading-6">
                Sustainability
              </p>
              <h5 className="w-91.75 font-pop font-normal text-[28px] text-white leading-11 pt-0.5 pb-5 ">
                With Our Industry-Leading Net-Zero Target Validated Our Hard
                Work Continues
              </h5>
              <p className="font-pop font-normal text-[16px] text-white leading-7">by Andrew Savage | January 16, 2024</p>
            </div>
          </div>
          <div className="w-1/3">
            <Images className={"rounded-[15px]"} imgSrc={blogThree} />
            <div className="pt-6 pb-8">
              <p className="font-pop font-bold text-[16px] text-[#00DD00] leading-6">
                Sustainability
              </p>
              <h5 className="w-91.75 font-pop font-normal text-[28px] text-white leading-11 pt-0.5 pb-5 ">
                With Our Industry-Leading Net-Zero Target Validated Our Hard
                Work Continues
              </h5>
              <p className="font-pop font-normal text-[16px] text-white leading-7">by Andrew Savage | January 16, 2024</p>
            </div>
          </div>
        </Flex>
        <div className="flex justify-center">
            <Button className={" border-[#00DD00] border hover:bg-transparent hover:text-white duration-300"} btnText={"View More"}/>
        </div>
      </Container>
    </div>
  );
};

export default News;
