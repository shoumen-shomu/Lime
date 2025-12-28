import React from "react";
import Container from "../Container";
import Flex from "../Flex";
import Images from "../Images";
import appOne from "/src/assets/appone.png";
import appTwo from "/src/assets/apptwo.png";
import appThree from "/src/assets/appthree.png";
import { Link } from "react-router-dom";

const App = () => {
  return (
    <div className="bg-[#EEEEEE] pt-20 pb-31.5">
      <Container>
        <div className="text-center pb-16">
          <p className="font-pop font-normal text-xl text-[#00B200] leading-5.5">
            The App
          </p>
          <h2 className="font-pop font-normal text-[40px] text-black leading-14">
            How to Lime
          </h2>
        </div>
        <div className="">
          <Flex className={"gap-x-5"}>
            <Link to={"/"}>
              <div>
                <Images className={"rounded-t-[20px]"} imgSrc={appOne} />
                <div className="flex items-start gap-x-10 pt-10 pl-7 pb-17 bg-white rounded-b-[20px] w-103.5">
                  <p className="font-pop font-normal text-xl text-[#00B200]">
                    Locate
                  </p>
                  <p className="font-pop font-normal text-sm text-black leading-[25.2px] w-57.5">
                    Download the Lime app to find a vehicle.
                  </p>
                </div>
              </div>
            </Link>
            <Link to={"/"}>
              <div>
                <Images className={"rounded-t-[20px]"} imgSrc={appTwo} />
                <div className="flex items-start gap-x-10 pt-10 pl-7 pb-11 bg-white rounded-b-[20px] w-103.5">
                  <p className="font-pop font-normal text-xl text-[#00B200]">
                    Scan
                  </p>
                  <p className="font-pop font-normal text-sm text-black leading-[25.2px] w-61.75">
                    Scan the QR code on the vehicle to unlock. Learn how to ride
                    safely in the app.
                  </p>
                </div>
              </div>
            </Link>
            <Link to={"/"}>
              <div>
                <Images className={"rounded-t-[20px]"} imgSrc={appThree} />
                <div className="flex items-start gap-x-10 pt-10 pl-7 pb-11 bg-white rounded-b-[20px] w-103.5">
                  <p className="font-pop font-normal text-xl text-[#00B200]">
                    Ride
                  </p>
                  <p className="font-pop font-normal text-sm text-black leading-[25.2px] w-57.75">
                    Follow all traffic rules, stick to the streets and bike
                    lanes where legally permitted.
                  </p>
                </div>
              </div>
            </Link>
          </Flex>
        </div>
      </Container>
    </div>
  );
};

export default App;
