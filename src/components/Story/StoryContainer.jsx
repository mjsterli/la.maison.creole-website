import { Box, Container, Grid, Typography } from "@mui/material";
import backgroundImage from "../../assets/la-maison-creole.bg.jpg";

const StoryContainer = () => {
  return (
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
            flexWrap: "wrap",
            justifyContent: "center",
            flexDirection: "row",
            alignItems: "center",
            height: `calc(100vh - 64px)`
          }}
        >
          <Grid>
            <Typography className="imperial-script-regular">
              Welcome to
            </Typography>
          </Grid>
          <Grid>
            <Typography className="imperial-script-regular">
              La Maison Creole
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default StoryContainer;
