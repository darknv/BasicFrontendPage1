import React from 'react'
import { ArrowRight } from "lucide-react";

const CardContent = (props) => {
  return (
    <div className="absolute h-full w-full top-0 left-0  text-white flex flex-col justify-between p-5">
        <div className="h-10 w-10 rounded-full bg-white font-bold text-black flex justify-center items-center">
          <h2> {props.id} </h2>
        </div>
        <div>
          <p className="text-lg mt-45">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ab,
            obcaecati? ipsum dolor sit amet consectetur
          </p>
        </div>
        <div className="flex items-center justify-between">
          <button className="bg-blue-500 rounded-4xl px-5 py-2 font-bold"> {props.tag} </button>
          <button className="mx-5 bg-blue-500 h-10 w-10 rounded-full flex justify-center items-center">
            <ArrowRight />
          </button>
        </div>
      </div>
  )
}

export default CardContent