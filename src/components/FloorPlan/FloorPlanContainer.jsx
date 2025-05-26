import './FloorPlanContainer.css';
import { Box } from '@mui/material';

const FloorPlanContainer = () => {
  const path = "/assets/photos/";
  return (
    <Box id="floor-plan" component="section">
      <Box sx={{paddingInline: '2rem'}}>
        <img src={`${path}floor-plan.jpg`} />
      </Box>
    </Box>
  );
};

export default FloorPlanContainer;