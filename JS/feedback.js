$(document).ready(function () {
    const ratingLabels = {
        1: "(1/5 - Kurang)",
        2: "(2/5 - Cukup)",
        3: "(3/5 - Bagus)",
        4: "(4/5 - Sangat Bagus)",
        5: "(5/5 - Luar Biasa!)"
    };

    function validateField($input) {
        const id = $input.attr("id");
        const val = $input.val().trim();
        let msg = "";

        if (!val) msg = "Wajib diisi.";
        else if (id === "name" && val.length < 3) msg = "Nama minimal 3 karakter.";
        else if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) msg = "Format email tidak valid.";
        else if (id === "message" && val.length < 10) msg = "Ulasan minimal 10 karakter.";
        else if (id === "phone" && !/^[0-9]{10,15}$/.test(val)) msg = "Nomor telepon harus 10–15 angka.";

        if (msg) {
            $input.addClass("invalid").removeClass("valid");
            $input.next(".error").text(msg).fadeIn(150);
            return false;
        }
        $input.removeClass("invalid").addClass("valid");
        $input.next(".error").fadeOut(150);
        return true;
    }

    $("#feedbackForm input, #feedbackForm textarea").on("focus", function () {
        $(this).css("background-color", "#2b1c10");
    }).on("blur", function () {
        $(this).css("background-color", "#180e06");
        validateField($(this));
    });

    $("#phone").on("keypress", function (e) {
        if (e.key.length === 1 && !/[0-9]/.test(e.key)) {
            e.preventDefault();
            $(this).addClass("invalid").next(".error").text("Hanya boleh angka (0–9).").fadeIn(150);
        }
    });

    $("input[name='rating']").on("change", function () {
        $("#ratingText").text(ratingLabels[$(this).val()]);
        $("#ratingError").fadeOut(150);
    });

    $("#starRating label").on("mousemove", function () {
        $("#ratingText").text(ratingLabels[$(this).data("val")]);
    });

    $("#starRating").on("mouseleave", function () {
        const checked = $("input[name='rating']:checked").val();
        $("#ratingText").text(checked ? ratingLabels[checked] : "");
    });

    $("#resetBtn").on("click", function () {
        $("#feedbackForm")[0].reset();
        $("#feedbackForm input, #feedbackForm textarea").removeClass("invalid valid").css("background-color", "#180e06");
        $(".error").fadeOut(150);
        $("#ratingText").text("");
        $("#formStatus").slideUp(150);
    });

    $("#feedbackForm").on("submit", function (e) {
        e.preventDefault();
        const rating = $("input[name='rating']:checked").val();
        const ok = validateField($("#name")) & validateField($("#email")) & validateField($("#message")) & validateField($("#phone"));

        if (!rating) $("#ratingError").text("Pilih rating bintang dulu.").fadeIn(150);

        if (!ok || !rating) {
            $("#formStatus").removeClass("success").addClass("failure").text("Lengkapi form dengan benar terlebih dahulu.").slideDown(200);
            return;
        }

        const $item = $(`
            <div class="testimonial-item">
                <div class="user-info">
                    <span class="user-name"></span>
                    <span class="stars-display"></span>
                </div>
                <p class="user-text"></p>
            </div>
        `).hide();

        $item.find(".user-name").text($("#name").val().trim());
        $item.find(".stars-display").text("★".repeat(Number(rating)));
        $item.find(".user-text").text($("#message").val().trim());

        $("#testimonialList").prepend($item);
        $item.slideDown(250);

        $("#formStatus").removeClass("failure").addClass("success").text("Terima kasih! Feedback kamu berhasil dikirim.").slideDown(200);
        $("#feedbackForm")[0].reset();
        $("#feedbackForm input, #feedbackForm textarea").removeClass("invalid valid");
        $("#ratingText").text("");
    });
});