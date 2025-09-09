import { Box, Container, Grid, Typography, useMediaQuery } from '@mui/material';
import backgroundImage from '../../assets/la-maison-creole.bg.jpg';
import logo from '../../assets/maison-creole-house-logo.svg';
import './StoryContainer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram, faXTwitter, faAirbnb } from '@fortawesome/free-brands-svg-icons';

function StoryContainer({ navBarHeight }) {
  const mobileMax330 = useMediaQuery('(max-width: 330px)');
  const mobileMax432 = useMediaQuery('(max-width: 432px)');
  const mobileMax768 = useMediaQuery('(max-width: 768px)');
  const mobileMax1083 = useMediaQuery('(max-width: 1083px)');
  const mobileMax1102 = useMediaQuery('(max-width: 1102px)');

  const className = mobileMax330 ? 'imperial-script-330' : mobileMax432 ? 'imperial-script-432' : mobileMax768 ? 'imperial-script-768' : mobileMax1083 ? 'imperial-script-1083' : mobileMax1102 ? 'imperial-script-1102' : 'imperial-script-regular';
  console.info(`navBarHeight: ${JSON.stringify(navBarHeight)}`);

  function renderMax768() {
    return (
      <Grid
        container="true"
        sx={{
          display: 'flex',
          flexWrap: 'nowrap',
          justifyContent: 'center',
          flexDirection: 'column',
          alignItems: 'center',
          height: `calc(100vh - 64px)`,
        }}>
        <Grid>
          <Typography className={`${className}`}>Welcome to</Typography>
        </Grid>
        <Grid>
          <Typography className={`${className}`}>La Maison Creole</Typography>
        </Grid>
      </Grid>
    );
  }

  function renderDesktop() {
    return (
      <Grid
        container="true"
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          flexDirection: 'row',
          alignItems: 'center',
          height: `calc(100vh - ${navBarHeight}px)`,
        }}>
        <Grid>
          <Typography className={`${className}`}>Welcome to</Typography>
        </Grid>
        <Grid>
          <Typography className={`${className}`}>La Maison Creole</Typography>
        </Grid>
      </Grid>
    );
  }

  return (
    <Box
      sx={{
        position: 'relative',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundImage: `linear-gradient(var(--mui-palette-primary-custom-creole-blue), var(--mui-palette-primary-custom-creole-blue)), url(${backgroundImage})`,
        height: '100vh',
        width: '100%',
        zIndex: '2',
      }}>
      <Container>
        {mobileMax768 ? renderMax768() : renderDesktop()}{' '}
        <Box component="footer" sx={{ position: 'absolute', bottom: '5rem', right: '2rem', display: 'flex', columnGap: '15px' }}>
          <a href="https://www.facebook.com/profile.php?id=61578734768093" target="_blank">
            <FontAwesomeIcon icon={faFacebook} size="3x" color="var(--mui-palette-creole-main)" />
          </a>
          <a href="https://www.instagram.com/lamaisoncreole_newiberia/" target="_blank">
            <FontAwesomeIcon icon={faInstagram} size="3x" color="var(--mui-palette-creole-main)" />
          </a>
          <a href="https://x.com/maisoncreole_ni" target="_blank">
            <FontAwesomeIcon icon={faXTwitter} size="3x" color="var(--mui-palette-creole-main)" />
          </a>
          <a href="https://www.airbnb.com/rooms/1190666446396677771?s=67&unique_share_id=02c9b4b1-e143-40c4-a4e7-9e4a74d7a01e&source_impression_id=p3_1745289338_P3BAYmH4xU7sZb1t" target="_blank">
            <FontAwesomeIcon icon={faAirbnb} size="3x" color="var(--mui-palette-creole-main)" />
          </a>
        </Box>
      </Container>
    </Box>
  );
}

export default StoryContainer;
