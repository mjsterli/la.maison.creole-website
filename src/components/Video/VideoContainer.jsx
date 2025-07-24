import "./VideoContainer.css";
import navbarSections from '../NavBar/navbar.sections.json';
import { Box, Typography } from '@mui/material';
import logo from '../../assets/la.maison.creole.logo-v1.svg';

const VideoContainer = ({ videoId }) => {
  const videoSectionDetails = navbarSections.sections.find((section) => section.key == 'video');
  return (
    <Box id="video" component="section" sx={{ paddingBottom: '40px' }}>
      <Box component="header" sx={{ display: 'flex', gap: '1rem', alignItems: 'center', alignContent: 'center' }}>
        <img src={`${logo}`} style={{ width: '50px', height: 'auto' }} />
        <Box>
          <Typography className="section-header">{`${videoSectionDetails.name}`}</Typography>
          <Typography className="section-subheader">{`${videoSectionDetails.subsection}`}</Typography>
        </Box>
      </Box>
      <Box id="video-frame" sx={{ margin: '20px, 60px' }}>
        <iframe style={{ boxSizing: 'border-box', border: '0px', marginTop: '30px', width: '100%', height: 'auto', aspectRatio: '16/9' }} src={`https://www.youtube.com/embed/${videoId}`} title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
      </Box>
    </Box>
  );
};

export default VideoContainer;
