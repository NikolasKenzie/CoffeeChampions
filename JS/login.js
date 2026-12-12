$(function () {
  $("#username").on("focus", function () {
    $(this).css({
      "border-color": "#e7c896",
    });
  });

  $("#password")
    .on("focus", function () {
      $(this).css({
        "border-color": "#e7c896",
      });
    })
    .on("blur", function () {
      $(this).css({
        border: "",
      });
    })
    .on("keyup", function () {
      let length = $(this).val().length;
      if (length < 8) {
        $(".error-msg-password")
          .css("color", "red")
          .text("The password must consist of at least 8 characters")
          .show();
      } else {
        $(".error-msg-password").text("").hide();
      }
    });

  $(".a-forgotPassword").css({
    cursor: "pointer",
    color: "orange",
    "text-decoration": "underline",
  });

  $(".a-forgotPassword").on("click", function () {
    window.location.href = 'forgotPassword.html'
  });
});
