const hike = document.getElementById("hikeCards");

const cardHtml = (element) => `
  <div class="card" data-id="${element.id}">
    <div class="card__imgbox">
      <img src="${element.image}" alt="">
    </div>
    <h3>${element.name}</h3>
    <div class="card__description">
      <p>${element.brand}</p>
      <p>${element.descriptionShort}</p>
    </div>
    <div class="card__ratebox">
      <div class="ratebox__stars">
        <i class="bi bi-star-fill"></i>
        <i class="bi bi-star-fill"></i>
        <i class="bi bi-star-fill"></i>
        <i class="bi bi-star-fill"></i>
        <i class="bi bi-star-fill"></i>
      </div>
      <p>${element.reviewsCount} відгуків</p>
    </div>
    <div class="card__price">
      <p>${element.priceFormatted}</p>
      <i class="bi bi-heart"></i>
    </div>
    <button class="cartbutton">До кошика<i class="bi bi-cart"></i></button>
  </div>
`;

fetch("./knife-products.json")
    .then(response => response.json())
    .then(json => {
        const filteredByType = json.filter(element => {
            const filteredByType = json.filter(element => {
                switch (element.type) {
                    case "Аксесуар для заточування":
                    case "Засіб для догляду":
                    case "Туристичний інструмент":
                    case "Складана пилка":
                        hike.innerHTML += cardHtml(element);
                        break;
                }
            });
            const slicedCards = sortedByBonus.slice(0, 4);
        });
    });


