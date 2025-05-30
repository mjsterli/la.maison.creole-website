import "./ThingsToDoContainer.css";
import attractionCollection from "./attractions.json";
import { Box, Card, Grid, Container, CardMedia } from "@mui/material";
import { useEffect } from "react";

const ThingsToDoContainer = () => {
  useEffect(() => {
    const panels = document.querySelectorAll(".panel");
    // panels.forEach((panel) =>
    //   panel.addEventListener("transitionend", () => {
    //     panel.classList.add("display");
    //   }),
    // );

    panels.forEach((panel) =>
      panel.addEventListener("click", () => {
        removeActivePanel();

        setTimeout(() => {
          const addHandler = () => {
            panel.classList.add("display");
            panel.removeEventListener("transitionend", addHandler);
          };

          panel.addEventListener("transitionend", addHandler);
          panel.classList.add("active");
          panel.querySelector("div").classList.add("active");
        }, 1300);
      }),
    );

    const removeActivePanel = () => {
      let activePanel = document.querySelector(".panel.active.display");

      if (activePanel) {
        const removeHandler = () => {
          activePanel.classList.remove("active");
          activePanel.querySelector("div").classList.remove("active");
          activePanel.removeEventListener("transitionend", removeHandler);
        };

        activePanel.addEventListener("transitionend", removeHandler);
        activePanel.classList.remove("display");
      }
    };
    // const panelOverlays = document.querySelectorAll(".panel-overlay");

    // function startPanelCarousel() {
    //   let index = 0;
    //   if (panels) {
    //     panels[index].classList.add("active");
    //     panelOverlays[index].classList.add("active");
    //   }

    //   function selectNextPanel() {
    //     index = (index + 1) % panels.length;
    //     console.info(`index: ${index}`);
    //     removeActiveAttribute();

    //     panels[index].classList.add("active");
    //     setTimeout(selectNextPanel, 5000);
    //   }

    //   // setTimeout(selectNextPanel, 5000);
    // }

    // panels.forEach((panel) =>
    //   panel.addEventListener("click", () => {
    //     removeActiveAttribute();

    //     panel.classList.add("active");
    //     panel.querySelector("div").classList.add("active");
    //   }),
    // );

    function removeActiveAttribute() {
      panels.forEach((panel) => {
        panel.classList.remove("active");
        panel.classList.remove("display");
        panel.querySelector("div").classList.remove("active");
      });
    }

    // startPanelCarousel();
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
