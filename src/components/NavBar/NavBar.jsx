import { useEffect } from "react";
import "./NavBar.css";
import { AppBar, Toolbar, Button, Container, Link } from "@mui/material";

const NavBar = () => {
  useEffect(() => {
    console.info("Navbar loading");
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

  return (
    <AppBar position="sticky" sx={{ backgroundColor: "var(--mui-palette-creole-yellow)" }}>
      <Container maxWidth="lg">
        <Toolbar className="toolbar" disableGutters>
          <Link variant="h6" href="#video">
            Video
          </Link>
          <Link variant="h6" href="#photos">
            Photos
          </Link>
          <Link variant="h6" href="#floor-plan">
            Floorplan
          </Link>
          <Link variant="h6" href="#things-to-do">
            Things to do
          </Link>
          <Link variant="h6" href="#reviews">
            Reviews
          </Link>
          <Link variant="h6" href="#contactus">
            Contact us
          </Link>
          <Button id="btnBookStay" href="https://www.airbnb.com/rooms/1190666446396677771?check_in=2025-06-23&check_out=2025-06-25&guests=1&adults=1&s=67&unique_share_id=02c9b4b1-e143-40c4-a4e7-9e4a74d7a01e&source_impression_id=p3_1745289338_P3BAYmH4xU7sZb1t">
            Book Your Stay
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default NavBar;
