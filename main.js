//title
document.title = "Ali Bahri | javaScript";
// body
const allElements = document.body.querySelectorAll("*");
allElements.forEach((all) => {
  all.style.cssText = "box-sizing :border-box;";
});
document.body.style.cssText =
  "min-height:100vh; background:linear-gradient(#111,#107);margin:0;padding:0;color: #ffe;position:relative;";
// header
const header = document.createElement("header");

document.body.appendChild(header);
const logo = document.createElement("a");
const logoText = document.createTextNode("ALIBAHRI");
logo.appendChild(logoText);
const ul = document.createElement("ul");
header.appendChild(logo);
logo.setAttribute("href", "./index.html");
logo.style.cssText =
  "color:#ffe;text-decoration:none;font-weight:800;font-size:30px;";
header.style.cssText =
  "width:100%; display:flex; height:30px;align-items:center;justify-content:space-around;z-index:1000;position:sticky;top:0;background-color: #0000003b";

header.appendChild(ul);
for (let i = 0; i < 3; i++) {
  ul.appendChild(document.createElement("li"));
}
document.querySelectorAll("ul li").forEach((li) => {
  li.style.listStyle = "none";
  li.appendChild(document.createElement("a"));
});

ul.style.cssText =
  "width:40% ;display:flex;justify-content:space-around;align-items:center;";
ul.firstElementChild.classList.add("first-child");
ul.children[1].classList.add("second-child");
ul.children[2].classList.add("last-child");

const aInsideLi = document.querySelectorAll("li a");
aInsideLi.forEach((a) => {
  a.setAttribute("href", "#");
  a.style.cssText = "text-decoration:none;color:#ffe;padding-right:10px;";
  a.addEventListener("mouseover", function () {
    a.style.color = "#109";
    a.style.transitionDuration = "0.5s";
  });
  a.addEventListener("mouseout", function (e) {
    e.target.style.color = "#ffe";
  });
});
const firstLink = document.querySelector(".first-child a");
const secondLink = document.querySelector(".second-child a");
const thirdLink = document.querySelector(".last-child a");
firstLink.appendChild(document.createTextNode("Home"));
secondLink.appendChild(document.createTextNode("About"));
thirdLink.appendChild(document.createTextNode("Contact"));
logo.addEventListener("mouseover", function () {
  logo.style.color = "#109";
  logo.style.transitionDuration = "0.5s";
});
logo.addEventListener("mouseout", function (e) {
  e.target.style.color = "#ffe";
});
const container = document.createElement("div");
document.body.appendChild(container);
container.style.cssText =
  "flex:1;height:80%;width:80%;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background-color: #1111116a;";

container.appendChild(document.createElement("p"));
container.children[0].appendChild(
  document.createTextNode("This project created By Ali Bahri pure javaScript."),
);
container.children[0].style.cssText =
  "font-size:20px;font-weight:bold;word-spacing:8px;letter-spacing:3px;width:50%;line-height:1.9;";

//footer
const footer = document.createElement("footer");
document.body.appendChild(footer);
footer.style.cssText =
  "position:fixed;bottom:0px;display:block;min-height:100px;width:100%;z-index:100;background-color: #1111114e";
for (let i = 0; i < 3; i++) {
  footer.appendChild(document.createElement("p"));
}
const pFooter = document.querySelectorAll("footer p");
pFooter.forEach((p) => {
  p.style.textAlign = "center";
  p.style.cursor = "pointer";
});
pFooter[0].appendChild(document.createTextNode("Created by Ali Bahri @2026"));
pFooter[1].appendChild(document.createElement("a"));
pFooter[1].children[0].setAttribute("class", "insta");
const instagram = document.querySelector("footer p a.insta");
instagram.setAttribute("href", "https://instagram.com/aliibahri_");
instagram.appendChild(document.createTextNode("Instagram"));
instagram.style.cssText = "color:#ffe;text-decoration:none;";
instagram.setAttribute("target", "_blank");
pFooter[2].appendChild(document.createElement("a"));
pFooter[2].children[0].textContent = "Github";
let github = pFooter[2].children[0];
github.setAttribute("href", "https://github.com/Alibahrii");
github.style.cssText = "color:#ffe ; text-decoration:none;";
github.setAttribute("target", "_blank");
github.addEventListener("mouseover", function (e) {
  e.target.style.color = "#109";
});
github.addEventListener("mouseout", function (e) {
  e.target.style.color = "#ffe";
});
instagram.addEventListener("mouseover", function (e) {
  e.target.style.color = "#109";
});
instagram.addEventListener("mouseout", function (e) {
  e.target.style.color = "#ffe";
});
