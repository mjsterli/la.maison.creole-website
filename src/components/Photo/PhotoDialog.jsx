import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";
import DialogTitle from "@mui/material/DialogTitle";
import Dialog from "@mui/material/Dialog";
import { Box } from "@mui/material";
import Typography from "@mui/material/Typography";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGreaterThan, faLessThan } from "@fortawesome/free-solid-svg-icons";

export function SimpleDialog(props) {
  const { onClose, image, path, images, open } = props;
  const [currentImage, setCurrentImage] = useState(image);

  const handleClose = () => {
    onClose();
  };

  useEffect(() => {
    setCurrentImage(image);
  }, [image]);

  const changePic = (forward) => {
    const index = images.findIndex(
      (image) => image.filename == currentImage.filename
    );

    let nextIndex;
    if (forward) {
      nextIndex = index == images.length - 1 ? 0 : index + 1;
    } else {
      nextIndex = index == 0 ? images.length - 1 : index - 1;
    }
    setCurrentImage(images[nextIndex]);
  };

  const prevPic = () => {
    changePic(false);
  };

  const nextPic = () => {
    changePic(true);
  };

  return (
    <Dialog onClose={handleClose} open={open} maxWidth={true}>
      <DialogTitle
        sx={{
          backgroundColor: 'var(--mui-palette-creole-red)',
          color: 'white',
          textAlign: 'center',
          fontSize: '1.5rem',
          padding: '1rem',
        }}>
        {currentImage.description}
      </DialogTitle>
      <img src={`${path}${currentImage.filename}`} style={{ borderRadius: '0px' }} />
      <Box sx={{ position: 'absolute', top: '50%' }}>
        <Button
          onClick={prevPic}
          sx={{
            display: 'flex',
            width: '6vw',
            height: '6vw',
            minHeight: '57px',
            borderRadius: '50%',
            position: 'relative',
            backgroundColor: 'rgba(0, 0, 0, 0.15)',
            left: '1vw',
            alignContent: 'center',
            ':hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
            },
          }}>
          <FontAwesomeIcon icon={faLessThan} size="2x" color="white" />
        </Button>
      </Box>
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          right: '0',
        }}>
        <Button
          onClick={nextPic}
          sx={{
            display: 'flex',
            width: '6vw',
            height: '6vw',
            minHeight: '57px',
            borderRadius: '50%',
            position: 'relative',
            backgroundColor: 'rgba(0, 0, 0, 0.15)',
            right: '1vw',
            alignContent: 'center',
            ':hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
            },
          }}>
          <FontAwesomeIcon icon={faGreaterThan} size="2x" color="white" />
        </Button>
      </Box>
    </Dialog>
  );
}

SimpleDialog.propTypes = {
  onClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  selectedValue: PropTypes.string.isRequired
};
