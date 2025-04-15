import { AppBar, Button, Grid, Link, Toolbar } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material";
import "./App.css";

const theme = createTheme({
  cssVariables: true,
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <AppBar>
        <Toolbar>
          <Grid container spacing={2}>
            <Grid size={4}>
              <Link href="#">Photos</Link>
              <Link href="#">Layout</Link>
              <Link href="#">Things to do</Link>
              <Link href="#">Contact us</Link>
            </Grid>
          </Grid>
          <Button color="inherit" className="button">Book your Stay</Button>
        </Toolbar>
      </AppBar>
    </ThemeProvider>
  );
}

export default App;
