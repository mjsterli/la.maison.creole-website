import "./ThingsToDoContainer.css";
import attractionCollection from "./attractions.json";
import { Box, Card, Grid, Container, CardMedia } from "@mui/material";
import { useEffect } from "react";

const ThingsToDoContainer = () => {
  useEffect(() => {
    const panels = document.querySelectorAll(".panel");
    const panelOverlays = document.querySelectorAll(".panel-overlay");

    function startPanelCarousel() {
      let index = 0;
      if (panels) {
        panels[index].classList.add("active");
        panelOverlays[index].classList.add("active");
      }

      function selectNextPanel() {
        index = (index + 1) % panels.length;
        console.info(`index: ${index}`);
        removeActiveAttribute();

        panels[index].classList.add("active");
        setTimeout(selectNextPanel, 5000);
      }

      // setTimeout(selectNextPanel, 5000);
    }

    panels.forEach((panel) =>
      panel.addEventListener("click", () => {
        removeActiveAttribute();

        panel.classList.add("active");
        panel.querySelector("div").classList.add("active");
      }),
    );

    function removeActiveAttribute() {
      panels.forEach((panel) => {
        panel.classList.remove("active");
        panel.querySelector("div").classList.remove("active");
      });
    }

    startPanelCarousel();
  });

  return (
    <Box id="things-to-do" component="section">
      <Container sx={{ display: "flex", width: "90vw", justifyContent: "center" }}>
        {attractionCollection.attractions.map((attraction) => (
          <div className="panel" style={{ backgroundImage: `url(../../assets/attractions/${attraction.filename})` }}>
            <div className="panel-overlay">
              <h1>{`${attraction.description}`}</h1>
              <h3>{`${attraction.title}`}</h3>
            </div>
          </div>
        ))}
      </Container>
    </Box>
  );
};

export default ThingsToDoContainer;
