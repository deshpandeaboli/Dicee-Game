var randomNumber1 = Math.floor(Math.random() * 6)+1;
var randomNumber2 = Math.floor(Math.random() * 6)+1;
//for left image
// Create the image file name based on the random number
var randomDiceImage1 = "dice" + randomNumber1 + ".png";


// Full image path (assuming images are inside an "images" folder)
var randomImageSource1 = "images/" + randomDiceImage1;

// Select the left image using DOM
var image1 = document.querySelector(".img1");

// Change the image source using setAttribute
image1.setAttribute("src", randomImageSource1);

//for right image
// Create the image file name based on the random number
var randomDiceImage2 = "dice" + randomNumber2 + ".png";


// Full image path (assuming images are inside an "images" folder)
var randomImageSource2 = "images/" + randomDiceImage2;

// Select the right image using DOM
var image2 = document.querySelector(".img2");

// Change the image source using setAttribute
image2.setAttribute("src", randomImageSource2);


if (randomNumber1 > randomNumber2) {
  document.querySelector("h1").innerHTML = "🚩 Player 1 Wins!";
} 
else if (randomNumber2 > randomNumber1) {
  document.querySelector("h1").innerHTML =  "🚩 Player 2 Wins!";
} 
else {
  document.querySelector("h1").innerHTML = "It's a Draw!";
}
