import Container from "../Container";
import Flex from "../Flex";
import Images from "../Images";
import eScooter from "/src/assets/E-Scooter.png";
import eBike from "/src/assets/E-Bike.png";

const Discover = () => {
  return (
    <Container className={"py-20"}>
      <div className="text-center pb-16">
        <p className="font-pop font-normal text-xl text-[#00B200] leading-5.5">
          Our Vehicles
        </p>
        <h2 className="font-pop font-normal text-[40px] text-black leading-14">
          Discover the Gen4
        </h2>
      </div>
      <Flex className={"gap-x-5 justify-center"}>
        <div className="py-15 px-20 bg-[#EEEEEE] rounded-[20px]">
          <Images imgSrc={eScooter} />
          <p className="font-pop font-normal text-xl text-black leading-8 text-center pt-9">
            E-Scooter
          </p>
        </div>
        <div className="py-15 px-20 bg-[#EEEEEE] rounded-[20px]">
          <Images imgSrc={eBike} />
          <p className="font-pop font-normal text-xl text-black leading-8 text-center pt-9">
            E-Bike
          </p>
        </div>
      </Flex>
    </Container>
  );
};

export default Discover;
