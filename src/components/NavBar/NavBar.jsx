import { useEffect, useRef, useState } from "react";
import "./NavBar.css";
import { AppBar, Toolbar, Button, Container, Link, useMediaQuery, Drawer, List, ListItem, ListItemButton, Box } from "@mui/material";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

const NavBar = () => {
  const mobileMax431 = useMediaQuery('(max-width: 431px)');
  const mobileMax764 = useMediaQuery('(max-width: 764px)');
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);
  const toolbar = useRef(null);

  function toggleDrawerMenu(isOpen) {
    setMobileMenuVisible(isOpen);
  }

  useEffect(() => {
    const sections = document.querySelectorAll('section');
    const links = document.querySelectorAll('.toolbar > a');

    window.addEventListener('scroll', () => {
      let currentSection;
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop - sectionHeight / 3) {
          currentSection = section.getAttribute('id');
        }
      });

      links.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
          link.classList.add('active');
        }
      });
    });
  });

  function openDrawer() {
    console.info('open');
    if (!mobileMenuVisible) toggleDrawerMenu(true);
  }

  const closeDrawer = () => {
    console.info('close');
    if (mobileMenuVisible) toggleDrawerMenu(false);
  };

  function renderMobileMax431() {
    return (
      <AppBar position="sticky" sx={{ backgroundColor: 'var(--mui-palette-creole-yellow)', bottom: '0px' }}>
        <Container maxWidth="sm">
          <Toolbar ref={toolbar} className="toolbar mobile" disableGutters sx={{ justifyContent: 'space-evenly' }}>
            <Button
              onClick={openDrawer}
              sx={{
                display: 'flex',
                width: '6vw',
                height: '6vw',
                borderRadius: '50%',
                position: 'relative',
                backgroundColor: 'rgba(0, 0, 0, 0)',
                left: '1vw',
                alignContent: 'center',
                ':hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                },
              }}>
              <FontAwesomeIcon icon={faBars} size="2x" color="white" />
            </Button>
            <Link href="#video">Video</Link>
            <Link href="#photos">Photos</Link>
          </Toolbar>
          <Drawer anchor="top" open={mobileMenuVisible} onClose={closeDrawer} disableScrollLock={true} className="toolbar" sx={{ width: '100vw' }}>
            <Box sx={{ backgroundColor: 'var(--mui-palette-creole-yellow)' }}>
              <List>
                <ListItem key="video">
                  <ListItemButton href="#video" onClick={closeDrawer}>
                    Video
                  </ListItemButton>
                </ListItem>
                <ListItem key="photo">
                  <ListItemButton href="#photos" onClick={closeDrawer}>
                    Photos
                  </ListItemButton>
                </ListItem>
                <ListItem key="floor-plan">
                  <ListItemButton href="#floor-plan" onClick={closeDrawer}>
                    Floorplan
                  </ListItemButton>
                </ListItem>
                <ListItem key="things-to-do">
                  <ListItemButton href="#things-to-do" onClick={closeDrawer}>
                    Things to do
                  </ListItemButton>
                </ListItem>
                <ListItem key="reviews">
                  <ListItemButton href="#reviews" onClick={closeDrawer}>
                    Reviews
                  </ListItemButton>
                </ListItem>
                <ListItem key="book-your-stay">
                  <ListItemButton href="https://www.airbnb.com/rooms/1190666446396677771?check_in=2025-06-23&check_out=2025-06-25&guests=1&adults=1&s=67&unique_share_id=02c9b4b1-e143-40c4-a4e7-9e4a74d7a01e&source_impression_id=p3_1745289338_P3BAYmH4xU7sZb1t" onClick={closeDrawer}>
                    Book Your Stay
                  </ListItemButton>
                </ListItem>
              </List>
            </Box>
          </Drawer>
        </Container>
      </AppBar>
    );
  }

  function renderMobileMax764() {
    return (
      <AppBar position="sticky" sx={{ backgroundColor: 'var(--mui-palette-creole-yellow)', bottom: '0px' }}>
        <Container maxWidth="sm">
          <Toolbar ref={toolbar} className="toolbar mobile" disableGutters sx={{ justifyContent: 'space-evenly' }}>
            <Button
              onClick={openDrawer}
              sx={{
                display: 'flex',
                width: '6vw',
                height: '6vw',
                borderRadius: '50%',
                position: 'relative',
                backgroundColor: 'rgba(0, 0, 0, 0)',
                left: '1vw',
                alignContent: 'center',
                ':hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                },
              }}>
              <FontAwesomeIcon icon={faBars} size="2x" color="white" />
            </Button>
            <Link href="#video">Video</Link>
            <Link href="#photos">Photos</Link>
            <Link href="#floor-plan">Floorplan</Link>
            <Link href="#things-to-do">Things to do</Link>
            <Button id="btnBookStayMobile" href="https://www.airbnb.com/rooms/1190666446396677771?check_in=2025-06-23&check_out=2025-06-25&guests=1&adults=1&s=67&unique_share_id=02c9b4b1-e143-40c4-a4e7-9e4a74d7a01e&source_impression_id=p3_1745289338_P3BAYmH4xU7sZb1t">
              Book Your Stay
            </Button>
            {/* <Link href="#reviews">Reviews</Link>
          <Link href="#contactus">Contact us</Link> */}
          </Toolbar>
          <Drawer anchor="top" open={mobileMenuVisible} onClose={closeDrawer} disableScrollLock={true} className="toolbar" sx={{ width: '100vw' }}>
            <Box sx={{ backgroundColor: 'var(--mui-palette-creole-yellow)' }}>
              <List>
                <ListItem key="video">
                  <ListItemButton href="#video" onClick={closeDrawer}>
                    Video
                  </ListItemButton>
                </ListItem>
                <ListItem key="photo">
                  <ListItemButton href="#photos" onClick={closeDrawer}>
                    Photos
                  </ListItemButton>
                </ListItem>
                <ListItem key="floor-plan">
                  <ListItemButton href="#floor-plan" onClick={closeDrawer}>
                    Floorplan
                  </ListItemButton>
                </ListItem>
                <ListItem key="things-to-do">
                  <ListItemButton href="#things-to-do" onClick={closeDrawer}>
                    Things to do
                  </ListItemButton>
                </ListItem>
                <ListItem key="reviews">
                  <ListItemButton href="#reviews" onClick={closeDrawer}>
                    Reviews
                  </ListItemButton>
                </ListItem>
              </List>
            </Box>
          </Drawer>
        </Container>
      </AppBar>
    );
  }

  function renderDesktop() {
    return (
      <AppBar position="sticky" sx={{ backgroundColor: 'var(--mui-palette-creole-yellow)' }}>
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
      </AppBar>
    );
  }

  return mobileMax431 ? renderMobileMax431() : mobileMax764 ? renderMobileMax764() : renderDesktop();
};

export default NavBar;
