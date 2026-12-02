$(function () {
  // Time-based greeting (JavaScript)
  var h = new Date().getHours();
  var g = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  $("#greeting").text(g + "! Thanks for visiting.");

  // Animate skill bars (jQuery)
  $(".bar i").each(function () {
    $(this).animate({ width: $(this).data("w") + "%" }, 900);
  });

  // Toggle projects section (jQuery)
  $("#projHead").on("click", function () { $("#projBody").slideToggle(250); });

  // Reveal contact details (jQuery)
  $("#showContact").on("click", function () {
    $("#contact").fadeToggle(200);
    $(this).text($("#contact").is(":visible") ? "Hide contact" : "Show contact");
  });

  // Print resume
  $("#printBtn").on("click", function () { window.print(); });
});
