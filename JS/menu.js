$(document).ready(function () {
  function filterMenu() {
    let keyword = $("#searchMenu").val().toLowerCase().trim();

    let selectedCategories = [];

    $(".category-filter:checked").each(function () {
      selectedCategories.push($(this).val());
    });


    $(".card-menu").each(function () {
      let productName = $(this).find("h3").text().toLowerCase();
      let productCategory = $(this).data("category");

      let matchName = productName.includes(keyword);

      let matchCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(productCategory);

      $(this).toggle(matchName && matchCategory);
    });


    $(".box-cardMenu").each(function () {
      let visibleProducts = $(this)
        .find(".card-menu")
        .filter(function () {
          return $(this).css("display") !== "none";
        }).length;

      $(this)
        .closest("section")
        .toggle(visibleProducts > 0);
    });

   
    let totalVisible = $(".card-menu").filter(function () {
      return $(this).css("display") !== "none";
    }).length;

    $("#noResults").toggle(totalVisible === 0);
  }

  $("#searchMenu").on("keypress", function (event) {
    if (event.which === 13) {
      event.preventDefault();
      filterMenu();
    }
  });
  $("#searchMenu").on("keyup", function (event) {
    filterMenu();
  });

  $(".category-filter").change(function () {
    filterMenu();
  });
});
