import "./VideoContainer.css";
import React from "react";
import { Box, useScrollTrigger } from "@mui/material";

const VideoContainer = ({ videoId }) => {
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0,
  });

  return (
    <Box component="section" id="video">
      <iframe style={{ boxSizing: "border-box", border: "0px", padding: "20px 60px", margin: "0px", width: "100%", height: "100%" }} src={`https://www.youtube.com/embed/${videoId}`} title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
    </Box>
  );
};

export default VideoContainer;
