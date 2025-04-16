import { readdirSync } from "fs";

const generatePictureColumns = () => {
  let pics = readdirSync((path = "assets/photos"));
  let secPics = document.getElementById("photo-section");

  pics.forEach((pic) => {});
};
