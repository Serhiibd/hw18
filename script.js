const items = document.querySelectorAll("#categories > li.item");
console.log(`У списку ${items.length} категорії`);
items.forEach((item) => {
  const title = item.querySelector("h2").textContent.trim();
  const count = item.querySelectorAll("ul > li").length;
  console.log(`Категорія: ${title}`);
  console.log(`Кількість елементів: ${count}`);
});

const ingredients = [
  "Картопля",
  "Гриби",
  "Часник",
  "Помідори",
  "Зелень",
  "Приправи",
];
const list = document.getElementById("ingredients");
const fragment = document.createDocumentFragment();
for (const text of ingredients) {
  const li = document.createElement("li");
  li.textContent = text;
  fragment.appendChild(li);
}
list.appendChild(fragment);

const images = [
  {
    url: "https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "White and Black Long Fur Cat",
  },
  {
    url: "https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "Orange and White Koi Fish Near Yellow Koi Fish",
  },
  {
    url: "https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
    alt: "Group of Horses Running",
  },
];

const gallery = document.getElementById("gallery");
const markup = images
  .map(
    ({ url, alt }) => `
        <li class="gallery__item">
          <img class="gallery__img" src="${url}" alt="${alt}" loading="lazy">
        </li>
      `
  )
  .join("");

gallery.insertAdjacentHTML("beforeend", markup);

document.addEventListener("DOMContentLoaded", () => {
  const counter = document.getElementById("counter");
  const valueEl = counter?.querySelector("#value");
  const incBtn = counter?.querySelector('[data-action="increment"]');
  const decBtn = counter?.querySelector('[data-action="decrement"]');

  if (!counter || !valueEl || !incBtn || !decBtn) {
    console.error(
      "Не знайдено розмітку лічильника (#counter, #value, кнопки)."
    );
    return;
  }

  let counterValue = Number(valueEl.textContent) || 0;

  const update = () => {
    valueEl.textContent = counterValue;
  };
  const increment = () => {
    counterValue += 1;
    update();
  };
  const decrement = () => {
    counterValue -= 1;
    update();
  };

  incBtn.addEventListener("click", increment);
  decBtn.addEventListener("click", decrement);
});
