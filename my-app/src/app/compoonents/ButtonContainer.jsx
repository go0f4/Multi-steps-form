import { MdKeyboardArrowLeft } from "react-icons/md";

export const ButtonContainer = ({ handleForward, handleBackward, count }) => {
  if (count === 3) return null;

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleBackward}
        className="flex items-center text-black w-[102px] border border-[#CBD5E1] px-3 py-2.5 rounded-[6px]"
      >
        <MdKeyboardArrowLeft size={24} />
        Back
      </button>

      <button
        onClick={handleForward}
        className="w-full px-3 py-[10px] bg-black text-white rounded-[6px] cursor-pointer"
      >
        Continue {count + 1}/3
      </button>
    </div>
  );
};