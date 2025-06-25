import { Box, Container, Grid, Typography, useMediaQuery } from "@mui/material";
import backgroundImage from "../../assets/la-maison-creole.bg.jpg";
import logo from "../../assets/maison-creole-house-logo.svg";
import "./StoryContainer.css";

function StoryContainer() {
  const isPhone = useMediaQuery("(max-width: 500px)");

  return (
    <Box
      sx={{
        position: "relative",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundImage: `linear-gradient(var(--mui-palette-primary-custom-creole-blue), var(--mui-palette-primary-custom-creole-blue)), url(${backgroundImage})`,
        height: "100vh",
        width: "100%",
        zIndex: "2",
      }}>
      <Box sx={{ position: "absolute", bottom: "5rem", left: "2rem" }}>{isPhone ? <img src={`${logo}`} style={{ width: "70px", height: "auto" }} /> : <img src={`${logo}`} style={{ width: "150px", height: "auto" }} />}</Box>
      <Container>
        <Grid
          container="true"
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            flexDirection: "row",
            alignItems: "center",
            height: `calc(100vh - 64px)`,
          }}>
          <Grid>
            <Typography className={isPhone ? "imperial-script-mobile" : "imperial-script-regular"}>Welcome to</Typography>
          </Grid>
          <Grid>
            <Typography className={isPhone ? "imperial-script-mobile" : "imperial-script-regular"}>La Maison Creole</Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default StoryContainer;
