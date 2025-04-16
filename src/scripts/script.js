const generatePictureColumns = () => {
  let secPics = document.getElementById("photo-section");

  for (let i = 1; i <= 36; i++) {
    let img = document.createElement("img");
    img.src = `assets/photos/${`${i}`.padStart(3, "0")}.jpg`;
    img.alt = `Image ${i}`;
    // img.classList.add("img-fluid", "col-4", "col-md-3", "col-lg-2");
    secPics.appendChild(img);
  }
};
