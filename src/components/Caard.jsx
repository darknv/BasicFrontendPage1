import React from "react";
import CardContent from "./CardContent";

const Caard = (props) => {
  return (
    <div className="h-120 w-70 rounded-4xl overflow-hidden relative mx-2 shrink-0">
      <img
        className="h-full w-full object-cover"
        src={props.img}
        alt="image 1"
      />
      < CardContent tag ={props.tag} id = {props.id} />
    </div>
  );
};

export default Caard;
