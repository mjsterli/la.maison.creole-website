import "./App.css";
import { useEffect, useRef, useState, useLayoutEffect } from 'react';
import { Box, useMediaQuery } from '@mui/material';
import NavBar from './components/NavBar/NavBar';
import StoryContainer from './components/Story/StoryContainer';
import PhotoContainer from './components/Photo/PhotoContainer';
import VideoContainer from './components/Video/VideoContainer';
import FloorPlanContainer from './components/FloorPlan/FloorPlanContainer';
import ThingsToDoContainer from './components/ThingsToDo/ThingsToDoContainer';
import ReviewsContainer from './components/Reviews/ReviewsContainer';

function App() {
  const navBarRef = useRef(null);
  const [navBarHeight, setNavBarHeight] = useState(0);
  const mobileMax599 = useMediaQuery('(max-width: 599px)');

  const setDocumentStyleProperty = (property, value) => {
    document.documentElement.style.setProperty(property, value);
  };

  useLayoutEffect(() => {
    const updateScrollPadding = () => {
      const navbarHeight = mobileMax599 ? 56 : 64;
      document.documentElement.style.scrollPaddingTop = `${navbarHeight}px`;
    };

    updateScrollPadding();
  });

  // useEffect(() => {
  //   if (navBarRef.current) {
  //     setNavBarHeight(navBarRef.current.offsetHeight);
  //     setDocumentStyleProperty('--navbar-height', `${navBarRef.current.offsetHeight}px`);
  //   }
  // }, []);

  return (
    <Box
      sx={{
        backgroundColor: 'var(--mui-palette-primary-main)',
        position: 'relative',
      }}>
      <NavBar ref={navBarRef} />
      <StoryContainer navBarHeight={navBarHeight} setDocumentStyleProperty={setDocumentStyleProperty} />
      <VideoContainer videoId="TLtEUHDpb8w" />
      <PhotoContainer />
      <FloorPlanContainer />
      <ThingsToDoContainer />
      <ReviewsContainer />
    </Box>
  );
}

export default App;
