import { Box, Container, Grid, Typography, useMediaQuery } from "@mui/material";
import backgroundImage from "../../assets/la-maison-creole.bg.jpg";
import logo from "../../assets/maison-creole-house-logo.svg";
import "./StoryContainer.css";

function StoryContainer() {
  const mobileMax330 = useMediaQuery('(max-width: 330px)');
  const mobileMax432 = useMediaQuery('(max-width: 432px)');
  const mobileMax768 = useMediaQuery('(max-width: 768px)');
  const mobileMax1024 = useMediaQuery('(max-width: 1024px)');

  const className = mobileMax330 ? 'imperial-script-330' : mobileMax432 ? 'imperial-script-432' : mobileMax768 ? 'imperial-script-768' : mobileMax1024 ? 'imperial-script-1024' : 'imperial-script-regular';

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
      <Box sx={{ position: 'absolute', bottom: '5rem', left: '2rem' }}>{!mobileMax432 ? <img src={`${logo}`} style={{ width: '150px', height: 'auto' }} /> : ''}</Box>
      <Container>{mobileMax768 ? renderMax768() : renderDesktop()}</Container>
    </Box>
  );
}

export default StoryContainer;
