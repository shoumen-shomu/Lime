
const Button = ({ className, btnText }) => {
  return (
    <div
      className={`py-3.5 px-6.25 bg-[#00DD00] rounded-[40px] font-pop font-normal text-3.5 text-black leading-[22.4px]  ${className}`}
    >
      {btnText}
    </div>
  );
};

export default Button;