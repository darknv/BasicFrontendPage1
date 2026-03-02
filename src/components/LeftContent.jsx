import React from "react";
import { ArrowUpRight } from "lucide-react";

const LeftContent = () => {
  return (
    <div className="flex flex-col justify-between h-full w-1/4 mx-8 ">
      <div className="px-4">
        <h1 className="font-bold mb-8 text-5xl leading-[1.1]">
          Prospective <br /> customer <br />
          segmentation
        </h1>
        <p className="mb-18">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Similique
          perferendis libero, tempora dolorem ducimus sequi eius provident culpa
          placeat modi sit amet consectetur adipisicing elit. 
        </p>
      </div>

      <div className="mt-7">
        <ArrowUpRight size={72} />
      </div>
    </div>
  );
};

export default LeftContent;
