import React from 'react';
import { Box, useScrollTrigger } from "@mui/material";

const VideoContainer = ({ videoId }) => {
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0
  });

  return (
    <Box
      id="video"
      sx={{
        margin: "0px",
        width: "100%",
        maxWidth: 800,
        mx: "auto",
        my: 4,
        aspectRatio: "16/9",
        backgroundColor: "var(--mui-palette-primary-main)"
      }}
    >
      <iframe
        margin="0px"
        width="100%"
        height="100%"
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        sx={{
          backgroundColor: "var(--mui-palette-primary-main)"
        }}
      />
    </Box>
  );
};

export default VideoContainer;
