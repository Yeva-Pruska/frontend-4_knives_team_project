const hits = document.getElementById("hitsCards");

fetch("./knife-products.json")
  .then(response => response.json())
  .then(json => {
    const sortedByBonus = json.toSorted((a, b) => b.bonusPoints - a.bonusPoints);
    const slicedCards = sortedByBonus.slice(0, 7)

    slicedCards.forEach(element => {
      hits.innerHTML += `
        <div class="hits__card" data-id="${element.id}">
          <img src="${element.image}" alt="">
          <h3>${element.name}</h3>
          <div class="hits__card__textbox">
            <p>${element.brand}</p>
            <p>${element.descriptionShort}</p>
          </div>
          <div class="hits__card__ratebox">
            <div class="ratebox__stars">
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <i class="bi bi-star-fill"></i>
              <p>${element.reviewsCount} відгуків</p>
            </div>
          </div>
          <div class="hits__card__price">
            <p>${element.priceFormatted}</p>
            <i class="bi bi-heart"></i>
          </div>
          <button>До кошика<i class="bi bi-cart"></i></button>
        </div>
      `;
    });
  });