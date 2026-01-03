// selects the #container div
const container = document.querySelector("#container");

const p = document.createElement("p");
const p2 = document.createElement("p");
const h3 = document.createElement("h3");
const h1 = document.createElement("h1");
const div = document.createElement("div");

// add text
p.textContent = "Hey I'm red!";
h3.textContent = "I'm a blue h3!";
h1.textContent = "I'm in a div";
p2.textContent = "ME TOO!";

// add style rules
p.style.cssText = "color: red;";
h3.style.cssText = "color: blue;";
div.style.cssText = "border: 1px solid black; background-color: pink;";

// append to container 
container.appendChild(h3);
container.appendChild(p); 
container.appendChild(div);

// append to div 
div.appendChild(h1);
div.appendChild(p2);






