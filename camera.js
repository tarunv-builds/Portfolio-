const cam = document.getElementById("cam");
const btn = document.getElementById("cool-btn");

btn.addEventListener("click", () => {
  navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
      cam.srcObject = stream;
      cam.classList.add("on");
      btn.style.display = "none";      // hiding the button
    })
    .catch(err => {
      btn.textContent = "Camera blocked :(";
      console.log("Camera not available, displayed camera blocked text..", err);
    });
});



window.addEventListener("scroll", () => {
  console.log(window.scrollY);   // how many px scrolled from top
});