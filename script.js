
// Wait until the webpage is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Sima's Portfolio!");

    // Display a welcome message
    const exploreButton = document.querySelector(".btn");

    exploreButton.addEventListener("click", function () {
        console.log("Thanks for exploring my portfolio!");
    });

});
