const calloutButton = document.getElementById("calloutButton");
const commentPanel = document.getElementById("commentPanel");
const closePanel = document.getElementById("closePanel");
const hoverCallout = document.getElementById("hoverCallout");

/* click → expand full panel */
calloutButton.addEventListener("click", () => {
  commentPanel.style.display = "block";
  hoverCallout.style.display = "none";
  setTimeout(() => commentPanel.classList.add("open"), 10);
});

/* close button */
closePanel.addEventListener("click", () => {
  commentPanel.classList.remove("open");
  setTimeout(() => (commentPanel.style.display = "none"), 300);
});
