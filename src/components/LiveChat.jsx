import React, { useEffect, useRef, useState } from "react";
import Chat from "./Chat";
import { FaChevronDown } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { generateName, generateText } from "../utils/helper";
import { addMessage } from "../utils/livechat";
import { BsPersonCircle } from "react-icons/bs";
import { IoMdSend } from "react-icons/io";
function LiveChat() {
  const dispatch = useDispatch();
  const ChatList = useSelector((store) => store.chat.liveChats);
  const chatContainerRef = useRef(null);
  const [sendMessage, setSendMessage] = useState("");
  useEffect(() => {
    const i = setInterval(() => {
      dispatch(
        addMessage({
          name: generateName(),
          text: generateText(50),
        })
      );
    }, 2000);
    return () => clearInterval(i);
  }, [dispatch]);

  useEffect(() => {
    const container = chatContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [ChatList]);

  return (
    <div className="h-[660px] border rounded-md bg-white border-gray-200 w-full mx-2 overflow-hidden">
      <div className="font-semibold text-gray-800 px-4 text-2xl flex font-sans items-center">
        Live Chat
        <div className="px-2 py-4">
          <FaChevronDown color="#1e2939" size={20} />
        </div>
      </div>
      <div
        ref={chatContainerRef}
        className="px-3 overflow-y-auto h-[520px]" // adjust height as needed
      >
        {ChatList.map((chat, index) => (
          <Chat key={index} name={chat.name} text={chat.text} />
        ))}
      </div>
      <div className="">
        <form
          className="py-5 px-4 w-full flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            dispatch(
              addMessage({
                name: "munavar ahmed",
                text: sendMessage,
              })
            );
            setSendMessage("");
          }}
        >
          <BsPersonCircle color="#364153" size={35} />
          <input
            className="border-b-3 text-xl px-1 focus:outline-0 border-gray-300 w-full"
            value={sendMessage}
            onChange={(e) => setSendMessage(e.target.value)}
          ></input>
          <button
            className="mx-2 p-2 border-2 border-gray-400 rounded-full cursor-pointer"
            type="submit"
          >
            <IoMdSend color="gray" size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}

export default LiveChat;
