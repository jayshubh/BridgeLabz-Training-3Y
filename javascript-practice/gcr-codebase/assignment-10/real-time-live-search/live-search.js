const apiUrl = "http://localhost:3001/products";
let requestTimer;

$("#search").on("input", function () {
  clearTimeout(requestTimer);
  const value = $(this).val().trim();

  requestTimer = setTimeout(() => {
    $("#loading").show();

    $.ajax({
      url: apiUrl,
      method: "GET",
      data: value ? { q: value } : {},
    })
      .done((products) => {
        $("#results").empty();

        if (products.length === 0) {
          $("#results").html("<p>No products found</p>");
          return;
        }

        products.forEach((product) => {
          $("#results").append(`
            <div class="product">
              <img src="${product.image}" alt="${product.name}">
              <div><strong>${product.name}</strong><br>₹${product.price}</div>
            </div>
          `);
        });
      })
      .fail(() => $("#results").html("<p>Unable to search products.</p>"))
      .always(() => $("#loading").hide());
  }, 300);
});
