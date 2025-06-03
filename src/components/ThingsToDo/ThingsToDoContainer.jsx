import "./ThingsToDoContainer.css";
import attractionCollection from "./attractions.json";
import { Box, Card, Grid, Container, CardMedia } from "@mui/material";
import { useEffect } from "react";

const ThingsToDoContainer = () => {
  useEffect(() => {
    const panels = document.querySelectorAll(".panel");

    const activateAttractionTransition = (panel) => {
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
    };

    function startPanelCarousel() {
      setTimeout(selectNextPanel, 5000);
    }

    let index = 0;
    const selectNextPanel = () => {
      index = (index + 1) % panels.length;
      if (index == 0) {
        activateAttractionTransition(panels[index]);
        activateOnClick();
      } else {
        activateAttractionTransition(panels[index]);
        setTimeout(selectNextPanel, 5000);
      }
    };

    const activateOnClick = () => {
      panels.forEach((panel) => {
        panel.addEventListener("click", () => {
          const removeActivePanel = () => {
            let activePanel = document.querySelector(".panel.active.display");

            if (activePanel) {
              const removeHandler = () => {
                activePanel.classList.add("clickable");
                activePanel.classList.remove("active");
                activePanel.querySelector("div").classList.remove("active");
                activePanel.removeEventListener("transitionend", removeHandler);
              };

              activePanel.addEventListener("transitionend", removeHandler);
              activePanel.classList.remove("display");
            }
          };

          removeActivePanel();

          setTimeout(() => {
            const addHandler = () => {
              panel.classList.add("display");
              panel.removeEventListener("transitionend", addHandler);
            };

            panel.addEventListener("transitionend", addHandler);
            panel.classList.remove("clickable");
            panel.classList.add("active");
            panel.querySelector("div").classList.add("active");
          }, 1300);
        });
      });
    };

    startPanelCarousel();
  });

  return (
    <Box id="things-to-do" component="section">
      <Container sx={{ display: "flex", width: "90vw", justifyContent: "center" }}>
        {attractionCollection.attractions.map((attraction, index) => (
          <div className={`panel ${index == 0 ? "active display" : ""}`} style={{ backgroundImage: `url(../../assets/attractions/${attraction.filename})` }}>
            <div className={`panel-overlay ${index == 0 ? "active display" : ""}`}>
              <h1>
                <a href="https://www.tabasco.com/visit-avery-island/" target="_blank">
                  {`${attraction.title}`}{" "}
                </a>
              </h1>
              <h3>{`${attraction.description}`}</h3>
            </div>
          </div>
        ))}
      </Container>
    </Box>
  );
};

export default ThingsToDoContainer;
