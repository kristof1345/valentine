function addHearths() {
  let hearthsDiv = document.getElementById("hearths");
  for (let i = 0; i < 18; i++) {
    let newImg = document.createElement("img");
    newImg.src = "assets/hearth2.png";
    newImg.className = "hearth";
    newImg.style.position = "fixed";
    newImg.style.left = (Math.random() * 100).toString() + "%";
    newImg.style.top = (Math.random() * 100).toString() + "%";
    newImg.style.transform =
      "rotate(" + (Math.floor(Math.random() * 61) - 30).toString() + "deg)";
    newImg.style.zIndex = "-1";
    hearthsDiv.appendChild(newImg);
  }
}

addHearths();
