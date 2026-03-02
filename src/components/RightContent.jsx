import React from "react";
import Caard from "./Caard";

const RightContent = (props) => {

  return (
    <div className="flex flex-nowrap h-full w-full overflow-x-auto">
      {props.users.map(function (elem, idx) {
        return <Caard key= {idx} tag={elem.tag} id={elem.id} img={elem.image} />;
      })}
    </div>
  );
};

export default RightContent;
