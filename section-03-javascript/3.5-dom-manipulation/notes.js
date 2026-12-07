// ===== 3.5 DOM Manipulation =====

// ----- Selecting Elements -----
{
  const title = document.getElementById("main-title");
  const cards = document.getElementsByClassName("card");
  const header = document.querySelector("header");
  const firstCard = document.querySelector(".card");
  const nav = document.querySelector("#navbar");
  const allCards = document.querySelectorAll(".card");
  const allLinks = document.querySelectorAll("nav a");

  console.log(title, cards, header, firstCard, nav);
  console.log(allCards.length, allLinks.length); // 3 2
}

// ----- Reading and Changing Content -----
{
  const title = document.querySelector("h1");
  console.log(title.textContent); // "Hello World"
  title.textContent = "New Title";

  const container = document.querySelector(".content");
  console.log(container.innerHTML);
  container.innerHTML = "<p>New content</p>";

  const link = document.querySelector("a");
  link.href = "https://example.com";
  link.setAttribute("target", "_blank");
  console.log(link.getAttribute("href"));
}

// ----- Changing Styles -----
{
  const box = document.querySelector(".box");

  // Inline styles
  box.style.backgroundColor = "blue";
  box.style.padding = "20px";
  box.style.borderRadius = "8px";

  // Better: classes
  box.classList.add("active");
  box.classList.remove("hidden");
  box.classList.toggle("dark-mode");
  console.log(box.classList.contains("active")); // true
}

// ----- Creating, Adding, Removing Elements -----
{
  const container = document.querySelector(".content");

  const newParagraph = document.createElement("p");
  newParagraph.textContent = "I was created with JavaScript!";
  newParagraph.classList.add("dynamic");
  container.appendChild(newParagraph); // add at end

  const firstParagraph = document.createElement("p");
  firstParagraph.textContent = "I was added at the start!";
  container.prepend(firstParagraph); // add at beginning

  const middleParagraph = document.createElement("p");
  middleParagraph.textContent = "I was inserted before the last paragraph!";
  container.insertBefore(middleParagraph, newParagraph); // before a reference

  // Replace, then remove
  const oldElement = document.querySelector(".outdated");
  const newEl = document.createElement("div");
  newEl.textContent = "I replaced the old paragraph";
  oldElement.replaceWith(newEl);
  // oldElement.remove(); // would remove it instead of replacing
}

// ----- Event Handling -----
{
  const button = document.querySelector("#myButton");

  button.addEventListener("click", () => {
    console.log("Button was clicked!");
  });

  button.addEventListener("click", (event) => {
    console.log(event.target); // the clicked element
    console.log(event.type); // "click"
  });
}

// ----- Form Events -----
{
  const form = document.querySelector("#email-form");
  const input = document.querySelector("#email");

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // stop the page reloading
    console.log("Submitted:", input.value);
  });

  input.addEventListener("input", (event) => {
    console.log("Current value:", event.target.value);
  });
}

// ----- Keyboard Events -----
{
  document.addEventListener("keydown", (event) => {
    console.log(`Key pressed: ${event.key}`);

    if (event.key === "Escape") {
      console.log("Escape pressed (would close a modal)");
    }

    if (event.key === "Enter" && event.ctrlKey) {
      console.log("Ctrl+Enter pressed (would submit a form)");
    }
  });
}

// ----- Event Delegation -----
{
  // One listener on the parent instead of one per button
  const cardContainer = document.querySelector(".cards");
  cardContainer.addEventListener("click", (event) => {
    if (event.target.matches(".card-button")) {
      const cardId = event.target.dataset.id;
      console.log(`Card ${cardId} clicked`);
    }
  });
}

// ----- Data Attributes -----
{
  const btn = document.querySelector(".delete-btn");
  console.log(btn.dataset.id); // "42"
  console.log(btn.dataset.name); // "Alice"
}
