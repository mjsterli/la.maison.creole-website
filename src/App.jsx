import { useEffect, useRef } from "react";
import "./App.css";
import NavBar from "./components/NavBar/NavBar";
import StoryContainer from "./components/Story/StoryContainer";
import PhotoContainer from "./components/Photo/PhotoContainer";
import VideoContainer from "./components/Video/VideoContainer";

import backgroundImage from "./assets/la-maison-creole.bg.jpg";
import { Box } from "@mui/material";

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
    <Box
      sx={{
        backgroundColor: "var(--mui-palette-primary-main)",
        height: "100vh",
        position: "relative",
        zIndex: "-1"
      }}
    >
      <Box
        sx={{
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundImage: `linear-gradient(var(--mui-palette-primary-custom-creole-blue), var(--mui-palette-primary-custom-creole-blue)), url(${backgroundImage})`,
          height: "100vh",
          width: "100%",
          zIndex: "2"
        }}
      >
        <NavBar ref={navBarRef} />
        {/* <StoryContainer sx={{ top: `var(--navbar-height)` }} /> */}
        <StoryContainer />
        <PhotoContainer />
        <VideoContainer videoId="TLtEUHDpb8w" />
      </Box>
    </Box>
  );
}

export default App;
