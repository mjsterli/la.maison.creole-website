import { useEffect, useRef } from "react";
import "./App.css";
import NavBar from "./components/NavBar/NavBar";
import StoryContainer from "./components/Story/StoryContainer";
import PhotoContainer from "./components/Photo/PhotoContainer";
import VideoContainer from "./components/Video/VideoContainer";
import FloorPlanContainer from "./components/FloorPlan/FloorPlanContainer";

import { Box } from "@mui/material";

function App() {
  const navBarRef = useRef(null);

  const setDocumentStyleProperty = (property, value) => {
    document.documentElement.style.setProperty(property, value);
  };

  useEffect(() => {
    if (navBarRef.current) {
      setDocumentStyleProperty("--navbar-height", `${navBarRef.current.offsetHeight}px`);
    }
  }, []);

  return (
    <Box
      sx={{
        backgroundColor: "var(--mui-palette-primary-main)",
        position: "relative",
      }}>
      <NavBar ref={navBarRef} />
      {/* <StoryContainer sx={{ top: `var(--navbar-height)` }} /> */}
      <StoryContainer navBar={navBarRef} setDocumentStyleProperty={setDocumentStyleProperty} />
      <PhotoContainer />
      <VideoContainer videoId="TLtEUHDpb8w" />
      <FloorPlanContainer />
    </Box>
  );
}

export default App;
