import React from 'react';
import {Box, Typography} from '@mui/material';

const VideoContainer = ({ videoId }) => {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 800,
        mx: "auto",
        my: 4,
        aspectRatio: "16/9"
      }}
    >
      <iframe
        width="100%"
        height="100%"
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </Box>
  );
};

export default VideoContainer;
