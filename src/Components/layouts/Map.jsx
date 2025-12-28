import React from "react";
import Container from "../Container";
import Flex from "../Flex";
import Images from "../Images";
import mapPic from "/src/assets/map.png";
import appstore from "/src/assets/appstore.png";
import googleplay from "/src/assets/googlepay.png";
import { Link } from "react-router-dom";

const Map = () => {
  return (
    <div className="bg-[#1E1E1E]">
      <Container className={"bg-[#1A1A1A]"}>
        <Flex className={"gap-x-50"}>
          <div className="py-24 pl-40 ">
            <Images imgSrc={mapPic} />
          </div>
          <div className="">
            <p className="font-pop font-normal text-[40px] text-white leading-14 tracking-[-0.2px] ">
              Download the App
            </p>
            <div className="flex items-center pt-5">
              <Link to={"/"}>
                <Images className={"h-12.5"} imgSrc={appstore} />
              </Link>
              <Link to={"/"}>
                <Images imgSrc={googleplay} />
              </Link>
            </div>
          </div>
        </Flex>
      </Container>
    </div>
  );
};

export default Map;
