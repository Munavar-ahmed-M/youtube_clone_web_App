import React from "react";
import { BsPersonCircle } from "react-icons/bs";
const Chat = ({ name, text }) => {
  return (
    <div className=" shadow p-2">
      <div className="flex">
        <div className="py-1">
          <BsPersonCircle size={20} />
        </div>
        <span className="px-2 font-bold text-md">{name}</span>
      </div>
      <div className="text-sm pl-7">
        <p>{text}</p>
      </div>
    </div>
  );
};

export default Chat;
