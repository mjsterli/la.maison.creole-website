import { useEffect, useRef, useState } from "react";
import "./NavBar.css";
import { AppBar, Toolbar, Button, Container, Link, useMediaQuery, Drawer, List, ListItem, ListItemButton, Box } from "@mui/material";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import navbarSections from './navbar.sections.json';

const NavBar = () => {
  const mobileMax391 = useMediaQuery('(max-width: 391px)');
  const mobileMax484 = useMediaQuery('(max-width: 484px)');
  const mobileMax665 = useMediaQuery('(max-width: 665px)');
  const mobileMax975 = useMediaQuery('(max-width: 975px)');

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

  function closeDrawer() {
    console.info('close');
    if (mobileMenuVisible) toggleDrawerMenu(false);
  }

  function renderMobileMax(numOfMenuItemsToShow) {
    return (
      <AppBar position="sticky" sx={{ backgroundColor: 'var(--mui-palette-creole-yellow)', bottom: '0px' }}>
        <Container maxWidth="lg">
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
            {navbarSections.sections
              .filter((_, index) => index < numOfMenuItemsToShow)
              .map((section) => (
                <Link key={`${section.key}`} href={`${section.href}`}>{`${section.name}`}</Link>
              ))}
            <Button id="btnBookStayMobile" href="https://www.airbnb.com/rooms/1190666446396677771?s=67&unique_share_id=02c9b4b1-e143-40c4-a4e7-9e4a74d7a01e&source_impression_id=p3_1745289338_P3BAYmH4xU7sZb1t">
              Book Your Stay
            </Button>
          </Toolbar>
        </Container>
        {renderDrawer()}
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
            <Button id="btnBookStay" href="https://www.airbnb.com/rooms/1190666446396677771?s=67&unique_share_id=02c9b4b1-e143-40c4-a4e7-9e4a74d7a01e&source_impression_id=p3_1745289338_P3BAYmH4xU7sZb1t">
              Book Your Stay
            </Button>
          </Toolbar>
        </Container>
      </AppBar>
    );
  }

  function renderDrawer() {
    return (
      <Drawer anchor="top" open={mobileMenuVisible} onClose={closeDrawer} disableScrollLock={true} className="toolbar" sx={{ width: '100vw' }}>
        <Box sx={{ backgroundColor: 'var(--mui-palette-creole-yellow)' }}>
          <List>
            {navbarSections.sections.map((section) => (
              <ListItem key={`${section.key}`}>
                <ListItemButton href={`${section.href}`} onClick={closeDrawer}>
                  {`${section.name}`}
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    );
  }

  let numMenuItemsToShow = mobileMax391 ? 0 : mobileMax484 ? 1 : mobileMax665 ? 2 : mobileMax975 ? 3 : -1;

  return numMenuItemsToShow != -1 ? renderMobileMax(numMenuItemsToShow) : renderDesktop();
};



export default NavBar;
