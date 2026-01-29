
let button = document.querySelector("button");

button.addEventListener("mouseover", () => {
  document.body.style.backgroundColor = "#d51b1b";
});

button.addEventListener("mouseleave", () => {
    document.body.style = "background: #4444";
});



git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/Abdullah-adem/Salar_project.git
git push -u origin main