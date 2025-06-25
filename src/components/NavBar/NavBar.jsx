import { useEffect } from "react";
import "./NavBar.css";
import { AppBar, Toolbar, Button, Container, Link, useMediaQuery } from "@mui/material";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

const NavBar = () => {
  const isPhone = useMediaQuery("(max-width: 500px)");

  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const links = document.querySelectorAll(".toolbar > a");

    window.addEventListener("scroll", () => {
      let currentSection;
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop - sectionHeight / 3) {
          currentSection = section.getAttribute("id");
        }
      });

      links.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentSection}`) {
          link.classList.add("active");
        }
      });
    });
  });

  function renderPhone() {
    return (
      <Container maxWidth="sm">
        <Toolbar className="toolbar mobile" disableGutters>
          <Link href="#video">Video</Link>
          <Link href="#photos">Photos</Link>
          <Link href="#floor-plan">Floorplan</Link>
          <Link href="#things-to-do">Things to do</Link>
          <Button
            sx={{
              display: "flex",
              width: "6vw",
              height: "6vw",
              borderRadius: "50%",
              position: "relative",
              backgroundColor: "rgba(0, 0, 0, 0)",
              left: "1vw",
              alignContent: "center",
              ":hover": {
                backgroundColor: "rgba(0, 0, 0, 0.5)",
              },
            }}>
            <FontAwesomeIcon icon={faBars} size="2x" color="white" />
          </Button>
          {/* <Link href="#reviews">Reviews</Link>
          <Link href="#contactus">Contact us</Link> */}
        </Toolbar>
      </Container>
    );
  }

  function renderDesktop() {
    return (
      <Container maxWidth="lg">
        <Toolbar className="toolbar" disableGutters>
          <Link href="#video">Video</Link>
          <Link href="#photos">Photos</Link>
          <Link href="#floor-plan">Floorplan</Link>
          <Link href="#things-to-do">Things to do</Link>
          <Link href="#reviews">Reviews</Link>
          <Link href="#contactus">Contact us</Link>
          <Button id="btnBookStay" href="https://www.airbnb.com/rooms/1190666446396677771?check_in=2025-06-23&check_out=2025-06-25&guests=1&adults=1&s=67&unique_share_id=02c9b4b1-e143-40c4-a4e7-9e4a74d7a01e&source_impression_id=p3_1745289338_P3BAYmH4xU7sZb1t">
            Book Your Stay
          </Button>
        </Toolbar>
      </Container>
    );
  }

  return (
    <AppBar position="sticky" sx={{ backgroundColor: "var(--mui-palette-creole-yellow)" }}>
      {isPhone ? renderPhone() : renderDesktop()}
    </AppBar>
  );
};

export default NavBar;
