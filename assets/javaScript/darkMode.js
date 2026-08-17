  const toggleDrakMode = document.querySelector("#dark");
  const pageBody = document.querySelector("body");
  toggleDrakMode.addEventListener("click", () => {
    pageBody.classList.toggle("dark-mode");
});