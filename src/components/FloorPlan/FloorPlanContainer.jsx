import './FloorPlanContainer.css';
import { Box, Typography } from '@mui/material';
import navbarSections from '../NavBar/navbar.sections.json';
import logo from '../../assets/la.maison.creole.logo-v1.svg';

const FloorPlanContainer = () => {
  const floorplanSectionDetails = navbarSections.sections.find((section) => section.key == 'floorplan');
  const path = '/assets/photos/';
  return (
    <Box id="floor-plan" component="section">
      <Box component="header" sx={{ display: 'flex', gap: '1rem', alignItems: 'center', alignContent: 'center' }}>
        <img src={`${logo}`} style={{ width: '50px', height: 'auto' }} />
        <Box>
          <Typography className="section-header">{`${floorplanSectionDetails.name}`}</Typography>
          <Typography className="section-subheader">{`${floorplanSectionDetails.subsection}`}</Typography>
        </Box>
      </Box>
      <Box sx={{ paddingInline: '2rem', marginTop: '2rem' }}>
        <img src={`${path}floor-plan.jpg`} />
      </Box>
    </Box>
  );
};

export default FloorPlanContainer;