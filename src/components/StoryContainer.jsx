import { Box, Container, Grid, Typography } from "@mui/material";

const StoryContainer = () => {
  return (
    <Container>
      <Grid
        container="true"
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          height: "100vh"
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
  );
};

export default StoryContainer;
