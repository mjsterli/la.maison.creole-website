import { useEffect, useRef } from "react";
import "./App.css";
import NavBar from "./components/NavBar";
import StoryContainer from "./components/StoryContainer";
import PhotoContainer from "./components/PhotoContainer";

function App() {
  const navBarRef = useRef(null);

  useEffect(() => {
    if (navBarRef.current) {
      document.documentElement.style.setProperty(
        "--navbar-height",
        `${navBarRef.current.offsetHeight}px`
      );
    }
  }, []);

  return (
    <>
      <NavBar ref={navBarRef} />
      <StoryContainer sx={{ top: `var(--navbar-height)` }} />
      <PhotoContainer />
    </>
  );
}

export default App;
