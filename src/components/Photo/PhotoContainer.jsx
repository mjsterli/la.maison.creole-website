import {
  Box,
  ImageList,
  ImageListItem,
  ImageListItemBar,
  Button,
  Typography
} from "@mui/material";
import { useState } from "react";
import { SimpleDialog } from "./PhotoDialog";
import { nanoid } from "nanoid";
import imageInfo from "./imageInfo.json";

const PhotoContainer = () => {
  const [open, setOpen] = useState(false);
  const [image, setImage] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);
  const path = "/assets/photos/";

  // function generateImageFiles() {
  //   const numOfPhotos = 36;
  //   setImages(
  //     Array.from(
  //       { length: numOfPhotos },
  //       (_, index) => `/assets/photos/${(index + 1 + "").padStart(3, "0")}.jpg`
  //     )
  //   );
  //   setLoading(true);
  // }

  const openDialog = (image) => {
    setImage(image);
    setOpen(true);
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          backgroundColor: "var(--mui-palette-primary-main)",
          position: "relative",
          paddingTop: "1rem",
          paddingBottom: "1rem"
        }}
      >
        <Typography
          id="photos"
          fontSize={"2rem"}
          color={"var(--mui-palette-creole-main)"}
        >
          Photos
        </Typography>
      </Box>
      <Box
        sx={{
          position: "relative",
          backgroundColor: "var(--mui-palette-primary-main)",
          padding: "1rem"
        }}
      >
        <ImageList cols={4} gap={8}>
          {imageInfo.images.map((image) => (
            <Button key={nanoid()} onClick={() => openDialog(image)}>
              <ImageListItem key={nanoid()}>
                <img
                  style={{
                    borderRadius: "0.75rem",
                    filter: isLoaded ? "blur(0)" : "blur(5px)",
                    transition: "filter 0.3s ease-out"
                  }}
                  onLoad={() => setIsLoaded(true)}
                  srcSet={`${path}${image.filename}?w=161&fit=crop&auto=format&dpr=2 2x`}
                  src={`${path}${image.filename}?w=161&fit=crop&auto=format`}
                  alt={`alt-${image.filename}`}
                  loading="lazy"
                />
                <ImageListItemBar
                  title={image.description}
                  subtitle={image.location}
                />
              </ImageListItem>
            </Button>
          ))}
        </ImageList>
        <SimpleDialog
          onClose={() => setOpen(false)}
          open={open}
          image={image}
          path={path}
          images={imageInfo.images}
        />
      </Box>
    </>
  );
};

export default PhotoContainer;
