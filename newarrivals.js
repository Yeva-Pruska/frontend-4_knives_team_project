const cardcontainerne = document.getElementById("cardcontainerne")

fetch("./knife-products.json")
    .then(response => response.json())
    .then(json => {
        const slicedCardsNew = json.slice(0, 3);

        slicedCardsNew.forEach(element => {
            cardcontainerne.innerHTML += `
            <div class="hits__card" data-id="${element.id}">
            <div class="hits__card__imgbox">
              <img src="${element.image}" alt="">
            </div>
              <h3>${element.name}</h3>
                <div class="hits__card__description">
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
                  </div>
                <p>${element.reviewsCount} відгуків</p>
                </div>
                <div class="hits__card__price">
                  <p>${element.priceFormatted}</p>
                  <i class="bi bi-heart"></i>
                </div>
                <button class="cartbutton">До кошика<i class="bi bi-cart"></i></button>
            </div>`
        });
    })