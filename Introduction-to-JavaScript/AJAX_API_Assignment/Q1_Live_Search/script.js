const API_URL = "http://localhost:3001/products";
let searchTimer;

$("#searchInput").on("input", function () {
  const searchValue = $(this).val().trim();
  clearTimeout(searchTimer);

  if (!searchValue) {
    $("#results").empty();
    $("#loading").prop("hidden", true);
    $("#message").text("Start typing to search products.");
    return;
  }

  // A short debounce prevents sending a request for every keystroke immediately.
  searchTimer = setTimeout(function () {
    $("#loading").prop("hidden", false);
    $("#message").text("");
    $("#results").empty();

    $.ajax({
      url: API_URL,
      method: "GET",
      data: { q: searchValue },
      dataType: "json"
    })
    .done(function (products) {
      $("#results").empty();

      if (products.length === 0) {
        $("#message").text("No products found");
        return;
      }

      $("#message").text("");
      products.forEach(function (product) {
        const card = $("<article>").addClass("product");
        const image = $("<img>").attr("src", product.image).attr("alt", product.name);
        const details = $("<div>");
        $("<h3>").text(product.name).appendTo(details);
        $("<p>").addClass("price").text("₹" + product.price).appendTo(details);
        card.append(image, details);
        $("#results").append(card);
      });
    })
    .fail(function () {
      $("#message").text("Unable to load products. Please try again.");
    })
    .always(function () {
      $("#loading").prop("hidden", true);
    });
  }, 250);
});
