import { Box, Typography } from '@mui/material';
import navbarSections from '../NavBar/navbar.sections.json';
import logo from '../../assets/la.maison.creole.logo-v1.svg';

const ReviewsContainer = () => {
  const reviewsSectionDetails = navbarSections.sections.find((section) => section.key == 'reviews');
  return (
    <Box id="reviews" component="section">
      <Box component="header" sx={{ display: 'flex', gap: '1rem', alignItems: 'center', alignContent: 'center' }}>
        <img src={`${logo}`} style={{ width: '50px', height: 'auto' }} />
        <Box>
          <Typography className="section-header">{`${reviewsSectionDetails.name}`}</Typography>
          <Typography className="section-subheader">{`${reviewsSectionDetails.subsection}`}</Typography>
        </Box>
      </Box>
      {/* <!-- Elfsight Airbnb Reviews | Untitled Airbnb Reviews --> */}
      <script src="https://static.elfsight.com/platform/platform.js" async></script>
      <div className="elfsight-app-99b1f2d7-854a-4cb0-96c3-35b2415d2806" data-elfsight-app-lazy></div>
    </Box>
  );
};

export default ReviewsContainer;
