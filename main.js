//shaking the image on hover and then opening the second page  on click 

  const btn = document.getElementById("shakeButton");
  const img = document.getElementById("shakeImg");
  const targetUrl = "page1.html";

  let running = false;

  btn.addEventListener("click", () => {
    if (running) return;   // prevent double-clicks
    running = true;

    btn.classList.add("animating");  
    img.classList.add("shake");      

    // when shake ends → fade-out
    img.addEventListener("animationend", function shakeDone(e) {
      if (e.animationName !== "shake") return;

      img.removeEventListener("animationend", shakeDone);
      img.classList.remove("shake");
      img.classList.add("fade-out");

      // when fade-out ends → redirect
      img.addEventListener("animationend", function fadeDone(ev) {
        if (ev.animationName !== "fadeOut") return;

        img.removeEventListener("animationend", fadeDone);
        window.location.href = targetUrl;
      });
    });
  });

//spinning cd and playing/pausing song on click
function toggleCD(cdId, songId) {
    const cd = document.getElementById(cdId);
    const song = document.getElementById(songId);

    if (cd.classList.contains("spin")) {
        // pause
        cd.classList.remove("spin");
        song.pause();
    } else {
        // play
        cd.classList.add("spin");
        song.play();
    }
}



