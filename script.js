$(document).ready(function () {
    $("#contactForm").on("submit", function (event) {
        event.preventDefault();

        const name = $("#name").val().trim();

        $("#result").html(
            "<h3>Thank You, " + $("<div>").text(name).html() +
            "!</h3><p>Your message has been received.</p>"
        );

        $("#contactForm")[0].reset();
    });
});
