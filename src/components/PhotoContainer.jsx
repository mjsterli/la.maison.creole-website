import { Box, ImageList, ImageListItem, ImageListItemBar } from "@mui/material";
import { useState, useEffect } from "react";

const PhotoContainer = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    generateImageFiles();
  }, []);

  function generateImageFiles() {
    const numOfPhotos = 36;
    setImages(
      Array.from(
        { length: numOfPhotos },
        (_, index) =>
          `./src/assets/photos/${(index + 1 + "").padStart(3, "0")}.jpg`
      )
    );
    setLoading(true);
  }

  return (
    <Box
      sx={{
        top: "93vh",
        position: "relative",
        backgroundColor: "var(--mui-palette-primary-main)",
        padding: "1rem"
      }}
    >
      <ImageList cols={4} gap={8}>
        {loading
          ? images.map((image) => (
              <ImageListItem key={image}>
                <img
                  style={{ borderRadius: "0.75rem" }}
                  srcSet={`${image}?w=161&fit=crop&auto=format&dpr=2 2x`}
                  src={`${image}?w=161&fit=crop&auto=format`}
                  alt={`alt-${image}`}
                  loading="lazy"
                />
                <ImageListItemBar title="Randoll" subtitle="Best" />
              </ImageListItem>
            ))
          : ""}
      </ImageList>
    </Box>
  );
};

export default PhotoContainer;
