import "./ThingsToDoContainer.css";
import attractionCollection from "./attractions.json";
import { Box, Grid, Container, useMediaQuery, Button, ImageListItem, ImageListItemBar, ImageList, Link, Typography } from '@mui/material';
import { useEffect } from 'react';
import { nanoid } from 'nanoid';
import navbarSections from '../NavBar/navbar.sections.json';
import logo from '../../assets/la.maison.creole.logo-v1.svg';

const ThingsToDoContainer = () => {
  const mobileMax570 = useMediaQuery('(max-width: 570px)');
  const mobileMax768 = useMediaQuery('(max-width: 768px)');
  const thingsSectionDetails = navbarSections.sections.find((section) => section.key == 'thingstodo');
  const numOfAttractionsToShow = mobileMax768 ? 3 : 5;

  useEffect(() => {
    if (!mobileMax570) {
      const panels = document.querySelectorAll('.panel');

      const activateAttractionTransition = (panel) => {
        const removeActivePanel = () => {
          let activePanel = document.querySelector('.panel.active.display');

          if (activePanel) {
            const removeHandler = () => {
              activePanel.classList.remove('active');
              activePanel.querySelector('div').classList.remove('active');
              activePanel.removeEventListener('transitionend', removeHandler);
            };

            activePanel.addEventListener('transitionend', removeHandler);
            activePanel.classList.remove('display');
          }
        };
        removeActivePanel();

        setTimeout(() => {
          const addHandler = () => {
            panel.classList.add('display');
            panel.removeEventListener('transitionend', addHandler);
          };

          panel.addEventListener('transitionend', addHandler);
          panel.classList.add('active');
          panel.querySelector('div').classList.add('active');
        }, 1300);
      };

      function startPanelCarousel() {
        setTimeout(selectNextPanel, 5000);
      }

      let index = 0;
      const selectNextPanel = () => {
        index = (index + 1) % panels.length;
        if (index == 0) {
          activateAttractionTransition(panels[index]);
          activateOnClick();
        } else {
          activateAttractionTransition(panels[index]);
          setTimeout(selectNextPanel, 5000);
        }
      };

      const activateOnClick = () => {
        panels.forEach((panel) => {
          panel.addEventListener('click', () => {
            const removeActivePanel = () => {
              let activePanel = document.querySelector('.panel.active.display');

              if (activePanel) {
                const removeHandler = () => {
                  activePanel.classList.add('clickable');
                  activePanel.classList.remove('active');
                  activePanel.querySelector('div').classList.remove('active');
                  activePanel.removeEventListener('transitionend', removeHandler);
                };

                activePanel.addEventListener('transitionend', removeHandler);
                activePanel.classList.remove('display');
              }
            };

            removeActivePanel();

            setTimeout(() => {
              const addHandler = () => {
                panel.classList.add('display');
                panel.removeEventListener('transitionend', addHandler);
              };

              panel.addEventListener('transitionend', addHandler);
              panel.classList.remove('clickable');
              panel.classList.add('active');
              panel.querySelector('div').classList.add('active');
            }, 1300);
          });
        });
      };

      startPanelCarousel();
    }
  });

  function renderMobileMax570() {
    return (
      <Box id="things-to-do" component="section">
        <Box component="header" sx={{ display: 'flex', gap: '1rem', alignItems: 'center', alignContent: 'center' }}>
          <img src={`${logo}`} style={{ width: '50px', height: 'auto' }} />
          <Box>
            <Typography className="section-header-thingstodo">{`${thingsSectionDetails.name}`}</Typography>
            <Typography className="section-subheader">{`${thingsSectionDetails.subsection}`}</Typography>
          </Box>
        </Box>
        <Box sx={{ paddingInline: '2rem', marginTop: '2rem' }}>
          <ImageList cols={1} gap={8}>
            {attractionCollection.attractions.map((attraction) => (
              <Button key={nanoid()} component={Link} href={`${attraction.link}`} target="_blank">
                <ImageListItem key={nanoid()}>
                  <img srcSet={`../../assets/attractions/${attraction.filename}?w=161&fit=crop&auto=format&dpr=2 2x`} src={`../../assets/attractions/${attraction.filename}?w=161&fit=crop&auto=format`} alt={`alt-${attraction.filename}`} loading="lazy" />
                  <ImageListItemBar title={attraction.title} />
                </ImageListItem>
              </Button>
            ))}
          </ImageList>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'row-reverse' }}>
          <Link href="https://www.tripadvisor.com/Attractions-g40337-Activities-New_Iberia_Louisiana.html" target="_blank" className="see-more">
            Discover More &rarr;
          </Link>
        </Box>
      </Box>
    );
  }

  function renderCarousel(numOfAttractions) {
    return (
      <Box id="things-to-do" component="section">
        <Box component="header" sx={{ display: 'flex', gap: '1rem', alignItems: 'center', alignContent: 'center' }}>
          <img src={`${logo}`} style={{ width: '50px', height: 'auto' }} />
          <Box>
            <Typography className="section-header-thingstodo">{`${thingsSectionDetails.name}`}</Typography>
            <Typography className="section-subheader">{`${thingsSectionDetails.subsection}`}</Typography>
          </Box>
        </Box>
        <Container sx={{ display: 'flex', width: '90vw', justifyContent: 'center', marginTop: '2rem' }}>
          {attractionCollection.attractions
            .filter((_, index) => index < numOfAttractions)
            .map((attraction, index) => (
              <div key={`${attraction.filename}`} className={`panel ${index == 0 ? 'active display' : ''}`} style={{ backgroundImage: `url(../../assets/attractions/${attraction.filename})` }}>
                <div className={`panel-overlay ${index == 0 ? 'active display' : ''}`}>
                  <h1>
                    <a href={`${attraction.link}`} target="_blank">
                      {`${attraction.title}`}{' '}
                    </a>
                  </h1>
                  <h3>{`${attraction.description}`}</h3>
                </div>
              </div>
            ))}
        </Container>{' '}
        <Box sx={{ display: 'flex', flexDirection: 'row-reverse', marginTop: '1rem' }}>
          <Link href="https://www.tripadvisor.com/Attractions-g40337-Activities-New_Iberia_Louisiana.html" target="_blank" className="see-more">
            Discover More &rarr;
          </Link>
        </Box>
      </Box>
    );
  }

  return mobileMax570 ? renderMobileMax570() : renderCarousel(numOfAttractionsToShow);
};

export default ThingsToDoContainer;
