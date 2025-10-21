import { useState } from "react";
import Posts from "./components/Posts";
import CreatePost from "./components/CreatePost";

const App = () => {
  const [show, setShow] = useState(false);

  function toggleComponent() {
    setShow((prev) => !prev);
  }

  return (
    <div>
      <CreatePost />
      <button onClick={toggleComponent}>toggle component</button>
      {show && <Posts />}
    </div>
  );
};

export default App;
