import "./PhotoContainer.css";
import { Box, ImageList, ImageListItem, ImageListItemBar, Button, useMediaQuery } from "@mui/material";
import { useState } from "react";
import { SimpleDialog } from "./PhotoDialog";
import { nanoid } from "nanoid";
import imageInfo from "./imageInfo.json";

const path = "/assets/photos/";

const PhotoContainer = () => {
  const [open, setOpen] = useState(false);
  const [image, setImage] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);
  const isPhone = useMediaQuery("(max-width: 500px)");
  const isTablet = useMediaQuery("(max-width: 1024px)");

  const renderPhone = () => {
    return (
      <ImageList cols={2} gap={8}>
        {imageInfo.images.map((image) => (
          <Button key={nanoid()} onClick={() => openDialog(image)}>
            <ImageListItem key={nanoid()}>
              <img
                style={{
                  filter: isLoaded ? "blur(0)" : "blur(5px)",
                  transition: "filter 0.3s ease-out",
                }}
                onLoad={() => setIsLoaded(true)}
                srcSet={`${path}${image.filename}?w=161&fit=crop&auto=format&dpr=2 2x`}
                src={`${path}${image.filename}?w=161&fit=crop&auto=format`}
                alt={`alt-${image.filename}`}
                loading="lazy"
              />
              <ImageListItemBar title={image.description} subtitle={image.location} />
            </ImageListItem>
          </Button>
        ))}
      </ImageList>
    );
  };

  const renderDesktop = () => {
    return (
      <ImageList cols={4} gap={8}>
        {imageInfo.images.map((image) => (
          <Button key={nanoid()} onClick={() => openDialog(image)}>
            <ImageListItem key={nanoid()}>
              <img
                style={{
                  filter: isLoaded ? "blur(0)" : "blur(5px)",
                  transition: "filter 0.3s ease-out",
                }}
                onLoad={() => setIsLoaded(true)}
                srcSet={`${path}${image.filename}?w=161&fit=crop&auto=format&dpr=2 2x`}
                src={`${path}${image.filename}?w=161&fit=crop&auto=format`}
                alt={`alt-${image.filename}`}
                loading="lazy"
              />
              <ImageListItemBar title={image.description} subtitle={image.location} />
            </ImageListItem>
          </Button>
        ))}
      </ImageList>
    );
  };

  const openDialog = (image) => {
    setImage(image);
    setOpen(true);
  };

  return (
    <Box id="photos" component="section">
      {isPhone ? renderPhone() : renderDesktop()}
      <SimpleDialog onClose={() => setOpen(false)} open={open} image={image} path={path} images={imageInfo.images} />
    </Box>
  );
};

export default PhotoContainer;
