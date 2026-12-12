$(function () {
  function handleSubmit() {
    let isValid = true;

    const passwordLength = $("#password").val().length;
    const pinLength = $("#pin").val().length;
    const usernameLength = $("#username").val().trim().length;
    const emailLength = $("#email").val().trim().length;

    if (usernameLength === 0) {
      $(".error-msg-username")
        .css("color", "red")
        .text("username can not be empty")
        .show();
      isValid = false;
    } else {
      $(".error-msg-username").text("").hide();
    }

    if (emailLength === 0) {
      $(".error-msg-email")
        .css("color", "red")
        .text("email can not be empty")
        .show();
      isValid = false;
    } else {
      $(".error-msg-email").text("").hide();
    }

    // check password

    if (passwordLength < 8) {
      $(".error-msg-password")
        .css("color", "red")
        .text("The password must consist of at least 8 characters")
        .show();
      isValid = false;
    } else {
      $(".error-msg-password").text("").hide();
    }

    if (pinLength !== 6) {
      $(".error-msg-pin")
        .css("color", "red")
        .text("The pin must consist of 6 characters")
        .show();
      isValid = false;
    } else {
      $(".error-msg-pin").text("").hide();
    }

    return isValid;
  }

   

  const $pin = $("#pin");
  const $errorMsg = $(".error-msg-pin");

  function updatePinState() {
    let val = $pin.val();

    if (val.length < 6) {
      $errorMsg.text("The pin must consist of 6 characters").show();
    } else {
      $errorMsg.text("").hide();
    }
  }

  $pin.on("focus", function () {
    updatePinState();
    $(".error-msg-pin").css("color", "red");
  });

  $(".submitButton").on("click", function () {
    handleSubmit();
  });

  $(".submitButton")
    .on("mouseenter", function () {
      $(this).css({
        "background-color": "#f9ed01",
        transform: "translateY(-2px)",
      });
    })
    .on("mouseleave", function () {
      $(this).css({
        "background-color": "",
        transform: "",
      });
    });
});
