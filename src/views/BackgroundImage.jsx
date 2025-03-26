import { Box } from '@mui/material';
import backGroundImage from '../assets/la-maison-creole-front-1100.jpg';

const BackgroundImage = () => {
return (
  <Box
    sx={{
      backgroundImage: `url(${backGroundImage})`,
      backgroundSize: 'cover',       // Cover the entire container
      backgroundPosition: 'center',  // Center the image
      backgroundRepeat: 'no-repeat', // Prevent repeating
      height: '1050px',              // Set a fixed height
      width: '100%',                // Full width
      display: 'flex',              // For centering content (optional)
      alignItems: 'center',         // Vertical center (optional)
      justifyContent: 'center',     // Horizontal center (optional)
    }}
    >
      {/* Top */}
      <Box sx={{height: 525, width: 1027.2, position: 'absolute', top: '8px', left: '8px', border: '10px white solid', borderRadius: '30px'}}>
      </Box>
      <Box sx={{position: 'absolute', top: '8px', left: '8px', border: '10px white solid', height: 525, width: 1027.2}}>
      </Box>
      <Box sx={{height: 525, width: 644.8, position: 'absolute', top: '8px', left: '1055.2px', border: '10px white solid', borderRadius: '30px'}}>
      </Box>
      <Box sx={{position: 'absolute', top: '8px', left: '1055.2px', border: '10px white solid', height: 525, width: 644.8}}>
      </Box>

      {/* Bottom */}
      <Box sx={{height: 485, width: 644.8, position: 'absolute', top: '553px', left: '1055.2px', border: '10px white solid', borderRadius: '30px'}}>
      </Box>
      <Box sx={{position: 'absolute', top: '553px', left: '1055.2px', border: '10px white solid', height: 485, width: 644.8}}>
      </Box>
      <Box sx={{height: 485, width: 505.6, position: 'absolute', top: '553px', left: '8px', border: '10px blue solid', borderRadius: '30px'}}>
      </Box>
      <Box sx={{position: 'absolute', top: '553px', left: '8px', border: '10px blue solid', height: 485, width: 505.6}}>
      </Box>
      <Box sx={{height: 525, width: 513.6, position: 'absolute', top: '553px', left: '529.6px', border: '10px white solid', borderRadius: '30px'}}>
      </Box>
      <Box sx={{position: 'absolute', top: '553px', left: '529.6px', border: '10px white solid', height: 525, width: 513.6}}>
      </Box>
    {/* Your content here */}
    {/* <h1 style={{ color: 'white' }}>Background Image</h1> */}
  </Box>);

};

export default BackgroundImage;