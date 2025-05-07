import { AppBar, Toolbar, Typography, Button, Container, Link } from '@mui/material';

const NavBar = () => {
  return (
    <AppBar position="sticky">
      <Container maxWidth="lg">
        <Toolbar
          className="toolbar"
          disableGutters
          sx={{
            display: "flex",
            justifyContent: "space-between",
            columnGap: "2rem"
          }}
        >
          <Link variant="h6" href="#photos" className="montserrat-regular">
            Photos
          </Link>
          <Link variant="h6" href="#video" className="montserrat-regular">
            Video
          </Link>
          <Link variant="h6" className="montserrat-regular">
            Floorplan
          </Link>
          <Link variant="h6" className="montserrat-regular">
            Things to do
          </Link>
          <Link variant="h6" className="montserrat-regular">
            Contact us
          </Link>
          <Button
            id="btnBookStay"
            href="https://www.airbnb.com/rooms/1190666446396677771?check_in=2025-06-23&check_out=2025-06-25&guests=1&adults=1&s=67&unique_share_id=02c9b4b1-e143-40c4-a4e7-9e4a74d7a01e&source_impression_id=p3_1745289338_P3BAYmH4xU7sZb1t"
          >
            Book Your Stay
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default NavBar;