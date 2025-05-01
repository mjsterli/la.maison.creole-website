import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";
import DialogTitle from "@mui/material/DialogTitle";
import Dialog from "@mui/material/Dialog";
import Typography from "@mui/material/Typography";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGreaterThan, faLessThan } from "@fortawesome/free-solid-svg-icons";

export function SimpleDialog(props) {
  const { onClose, image, path, images, open } = props;
  const [currentImage, setCurrentImage] = useState(image);

  const handleClose = () => {
    onClose(imagePath);
  };

  useEffect(() => {
    setCurrentImage(image);
  }, [image]);

  const prevPic = () => {
    const index = images.findIndex(
      (image) => image.filename == currentImage.filename
    );
    const prevIndex = index == 0 ? images.length - 1 : index - 1;
    setCurrentImage(images[prevIndex]);
  };

  const nextPic = () => {
    const index = images.findIndex(
      (image) => image.filename == currentImage.filename
    );
    const nextIndex = index == images.length - 1 ? 0 : index + 1;
    setCurrentImage(images[nextIndex]);
  };

  return (
    <Dialog onClose={handleClose} open={open} maxWidth={true}>
      <DialogTitle>{currentImage.description}</DialogTitle>
      <img src={`${path}${currentImage.filename}`} />
      <Button
        onClick={prevPic}
        sx={{
          width: "7%",
          height: "100%",
          position: "absolute",
          backgroundColor: "rgba(0, 0, 0, 0.35)",
          left: "0px"
        }}
      >
        <FontAwesomeIcon icon={faLessThan} size="2x" color="white" />
      </Button>
      <Button
        onClick={nextPic}
        sx={{
          width: "7%",
          height: "100%",
          position: "absolute",
          backgroundColor: "rgba(0, 0, 0, 0.35)",
          right: "0px"
        }}
      >
        <FontAwesomeIcon icon={faGreaterThan} size="2x" color="white" />
      </Button>
    </Dialog>
  );
}

SimpleDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  selectedValue: PropTypes.string.isRequired
};
