import React from "react";
import { RxAvatar } from "react-icons/rx";
const commandsData = [
  {
    name: "Muanvar ahmed",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. ",
    replies: [
      {
        name: "Muanvar ahmed",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. ",
        replies: [
          {
            name: "Muanvar ahmed",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. ",
            replies: [],
          },
        ],
      },
      {
        name: "Muanvar ahmed",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. ",
        replies: [],
      },
      {
        name: "Muanvar ahmed",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. ",
        replies: [],
      },
    ],
  },
  {
    name: "Muanvar ahmed",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. ",
    replies: [
      {
        name: "Muanvar ahmed",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. ",
        replies: [
          {
            name: "Muanvar ahmed",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. ",
            replies: [],
          },
          {
            name: "Muanvar ahmed",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. ",
            replies: [],
          },
        ],
      },
      {
        name: "Muanvar ahmed",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. ",
        replies: [],
      },
      {
        name: "Muanvar ahmed",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. ",
        replies: [],
      },
    ],
  },
];
const Commands = ({ name, text }) => {
  return (
    <div className=" bg-gray-50 w-full p-3 rounded-lg flex gap-4">
      <div>
        <RxAvatar color="black" size={30} />
      </div>
      <div>
        <div className="font-bold text-md ">{name} </div>
        <div className="text-sm">{text}</div>
      </div>
    </div>
  );
};

const CommandsList = ({commandData}) => {
  return commandData.map((command,index) => (
    <>
      <Commands key={index} name={command.name} text={command.text} />
      <div className="pl-6 border border-l-2 border-white border-l-gray-200 my-2 ml-7">
        {/* {command.replies.map((reply) => (
          <Commands name={reply.name} text={reply.text} />
        ))} */}
        <CommandsList commandData={command.replies}/>
      </div>
    </>
  ));
};

function CommandsContainer() {
  return (
    <div className="py-2 ">
      <h1 className="font-bold my-2">Commands:</h1>
      <CommandsList commandData={commandsData}/>
    </div>
  );
}

export default CommandsContainer;
