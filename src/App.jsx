import React from "react";
import Section1 from "./components/Section1";

export const App = () => {
  const users = [
    {
      id: "1",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      tag: "Satisfied",
    },
    {
      id: "2",
      image:
        "https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      tag: "UnderServed",
    },
    {
      id: "3",
      image:
        "https://plus.unsplash.com/premium_photo-1661757403301-ae68e1f1b827?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      tag: "UnderBanked",
    },
    {
  id: "4",
  // Fixed: Replaced the landing page link with a direct image source link
  image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=764&auto=format&fit=crop",
  tag: "UnderRated",
},
  
  ];

  return (
    <>
      <div>
        <Section1 users={users} />
      </div>
    </>
  );
};

export default App;
