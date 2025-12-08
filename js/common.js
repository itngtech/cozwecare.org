// Common JS
$(function () {
    // Shared Code
    $(".menu-wrapper").load("common/header.html", function () { // Callback after successfully load
        // randomMantra();
        activeMenus();
    });
    $(".footer").load("common/footer.html");
    
    // Notification: Under Development/ To any message display on top
    //$(".notification-wrapper").load("common/upgrading.html").delay(3000).slideDown('slow');
    //$(".notification-wrapper").on("click", ".notification a", function() {
    //    $(this).parent().slideUp('slow');
    //});
    
    //Notification: Older browser
    var isHomePage = $(location).attr("href").search("index");
    //debugger;
    if (isHomePage !== -1) {
        $(".lt-ie9 .notification-wrapper").load("common/upgrading.html").delay(3000).slideDown('slow');
        $(".lt-ie9 .notification-wrapper").on("click", ".notification a", function () {
            $(this).parent().slideUp("slow");
        });
    }
    
    // Language Translator
    $(".language-wrapper").load("common/language.html");
    $(".language-wrapper").on("click", ".drag", function() {
        $(".language").toggle("slow");
        $(".drag .fa").toggleClass("fa-chevron-down").toggleClass("fa-chevron-up");
    });
});

function randomMantra() {
	var length = $("#mantras .mantra").length;
	var ran = Math.floor(Math.random() * length) + 1;
	$("body #mantras .mantra:nth-child(" + ran + ")").show();
} // Not in use

function activeMenus() {
    $("#navbar-collapse li").removeClass("active");
    var parts = $(location).attr("href").split("/");
    var result = parts[parts.length - 1]; // Or parts.pop();
    
    $("#navbar-collapse li a").each(function () {
        var currentLink = $(this).attr("href");
        if(currentLink === result){
            $(this).parent().addClass("active");
            $(this).parents("#navbar-collapse li").addClass("active");
        }
    });    
}