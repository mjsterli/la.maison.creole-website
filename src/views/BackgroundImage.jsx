import { Box, Grid2 as Grid } from '@mui/material';
import backGroundImage from '../assets/la-maison-creole.svg';

const BackgroundImage = () => {
return (
  <Box
    sx={{
      backgroundImage: `url(${backGroundImage})`,
      backgroundSize: 'contain',       // Cover the entire container
      backgroundPosition: 'center',  // Center the image
      backgroundRepeat: 'no-repeat', // Prevent repeating
      height: '100vh',              // Set a fixed height
      width: '100vw',                // Full width
      display: 'flex',              // For centering content (optional)
      alignItems: 'center',         // Vertical center (optional)
      justifyContent: 'center',     // Horizontal center (optional)
    }}
    >
    <Box sx={{
      position: 'absolute',
      background: 'linear-gradient(0turn, #f69d3c, #3f87a6, #ebf8e1)',
      height: '100vh',
      width: '100vw',
      zIndex: -1
    }}>

    </Box>
    {/* <Box sx={{flexGrow: 1, border: '10px gold solid', height: '95vh', width: '98vw', position: 'absolute' }}>
    </Box>
    <Box container spacing={0} sx={{border: '10px grey solid', height: '95vh', width: '98vw', position: 'absolute'}}>
      <Grid size={8} sx={{border: '10px red solid'}} borderRadius={30}>
        <p>This</p>
      </Grid>
      <Grid size={4}>

      </Grid>
    </Box> */}
      {/* Top */}
      <Box sx={{boxSizing: 'border-box', height: '50%', width: '60%', position: 'absolute', top: '8px', left: '8px', border: '10px white solid', borderRadius: '30px'}}>
      </Box>
      <Box sx={{boxSizing: 'border-box', height: '50%', width: '60%', position: 'absolute', top: '8px', left: '8px', border: '10px white solid'}}>
      </Box>
      <Box sx={{boxSizing: 'border-box', height: '50%', width: 'calc(40vw - 8px)', position: 'absolute', top: '8px', left: 'calc(60vw + 8px)', border: '10px white solid', borderRadius: '30px'}}>
      </Box>
      <Box sx={{boxSizing: 'border-box', height: '50%', width: 'calc(40vw - 8px)', position: 'absolute', top: '8px', left: 'calc(60vw + 8px)', border: '10px white solid'}}>
      </Box>

      {/* Bottom */}
      <Box sx={{boxSizing: 'border-box', height: 'calc(50vh - 8px)', width: '30vw', position: 'absolute', top: 'calc(50vh + 8px)', left: '8px', border: '10px white solid', borderRadius: '30px'}}>
      </Box>
      <Box sx={{boxSizing: 'border-box', height: 'calc(50vh - 8px)', width: '30vw', position: 'absolute', top: 'calc(50vh + 8px)', left: '8px', border: '10px white solid'}}>
      </Box>
      <Box sx={{boxSizing: 'border-box', height: 'calc(50vh - 8px)', width: '30vw', position: 'absolute', top: 'calc(50vh + 8px)', left: 'calc(30vw + 8px)', border: '10px white solid', borderRadius: '30px'}}>
      </Box>
      <Box sx={{boxSizing: 'border-box', height: 'calc(50vh - 8px)', width: '30vw', position: 'absolute', top: 'calc(50vh + 8px)', left: 'calc(30vw + 8px)', border: '10px white solid'}}>
      </Box>
      <Box sx={{boxSizing: 'border-box', height: 'calc(50vh - 8px)', width: 'calc(40vw - 8px)', position: 'absolute', top: 'calc(50vh + 8px)', left: 'calc(60vw + 8px)', border: '10Gpx white solid', borderRadius: '30px'}}>
      </Box>
      <Box sx={{boxSizing: 'border-box', height: 'calc(50vh - 8px)', width: 'calc(40vw - 8px)', position: 'absolute', top: 'calc(50vh + 8px)', left: 'calc(60vw + 8px)', border: '10px white solid'}}>
      </Box>
      {/* <Box sx={{height: 485, width: 644.8, position: 'absolute', top: '553px', left: '1055.2px', border: '10px white solid', borderRadius: '30px'}}>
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
      </Box> */}
    {/* Your content here */}
    {/* <h1 style={{ color: 'white' }}>Background Image</h1> */}
  </Box>);

};

export default BackgroundImage;