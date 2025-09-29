export const Header = () => {
    return (
      <div className="flex flex-col gap-2">
        <img src="/logo.png" alt="Logo" className="size-[60px]" />
        <p className="text-[26px] text-black font-semibold">Join Us! 😎</p>
        <p className="text-[18px] text-[#8E8E8E] font-normal">
          Please provide all current information accurately.
        </p>
      </div>
    );
  };
  
  export const Header2 = () => {
    return (
      <div className="flex flex-col gap-2">
        <img src="/logo.png" alt="Logo" className="size-[60px]" />
        <p className="text-[26px] text-black font-semibold">You're All Set 🔥</p>
        <p className="text-[18px] text-[#8E8E8E] font-normal">
          We have received your submission. Thank you!
        </p>
      </div>
    );
  };