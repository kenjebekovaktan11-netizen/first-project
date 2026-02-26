// let role = ["Apple","Samsung","WiWio"];
// console.log(role);
// console.log(role.join(","));
// for (let i = 0; i < role.length; i++){
//     console.log(role[i]);
// }

// let role = [12,13,14,15,16,17,18,19,20];
// for (let i = 0; i < role.length; i++){
//     console.log(`Число: ${role[i]}`);
// }
// for (let num of role){
//     console.log(`Число: ${num}`)
// }

const burger = document.querySelector('.burger');

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
});

fetch('cars.json')
  .then(response => response.json())
  .then(cars => {
    const grid = document.querySelector('.grid');
    grid.innerHTML = ''; // очищаем старый HTML
    cars.forEach(car => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <div class="card__media">
          <img src="${car.image}" alt="${car.brand} ${car.model}" width="100%" height="100%">
          ${car.badge ? `<div class="badge">${car.badge}</div>` : ''}
        </div>
        <div class="card__body">
          <div class="card__top">
            <h3 class="card__title">${car.brand} ${car.model}</h3>
            <div class="price">${car.price}</div>
          </div>
          <div class="meta">
            <span>${car.year}</span><span>•</span><span>${car.engine}</span><span>•</span><span>${car.km}</span>
          </div>
          <div class="tags">
            <span class="tag">${car.location}</span>
            <span class="tag">${car.owner}</span>
            <span class="tag">${car.condition}</span>
          </div>
          <div class="card__actions">
            <button class="btn btn--ghost" type="button">В избранное</button>
            <button class="btn btn--primary" type="button">Подробнее</button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  });
  const img = document.createElement('img');
img.src = car.image; // путь берётся из JSON
img.alt = `${car.brand} ${car.model}`;
grid.appendChild(img);