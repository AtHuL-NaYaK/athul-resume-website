
$(document).ready(function() {

    // Welcome message effect
    $(".home-content").hide();

    $(".home-content").fadeIn(1200);

    // Button hover effect
    $(".btn").hover(
        function() {
            $(this).css("transform", "scale(1.05)");
        },
        function() {
            $(this).css("transform", "scale(1)");
        }
    );

});
