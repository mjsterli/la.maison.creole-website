import { Box, Container, Grid, Typography } from "@mui/material";
import backgroundImage from "../assets/la-maison-creole.bg.jpg";

const StoryContainer = () => {
  return (
    <Box sx={{backgroundColor: 'var(--mui-palette-primary-main)'}}>
      <Box
        sx={{
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundImage: `linear-gradient(var(--mui-palette-primary-custom-creole-blue), var(--mui-palette-primary-custom-creole-blue)), url(${backgroundImage})`,
          height: "100vh",
          width: "100%",
          zIndex: "2"
        }}
      >
        <Container>
          <Grid
            container="true"
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center"
            }}
          >
            <Grid>
              <Typography>Welcome to</Typography>
            </Grid>
            <Grid>
              <Typography>La Maison Creole</Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default StoryContainer;
