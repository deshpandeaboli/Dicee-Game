🎲 Dicee Game

A simple browser-based dice game built using HTML, CSS, and JavaScript.
This project is part of a Udemy web development course and demonstrates basic DOM manipulation and random number generation in JavaScript.

🚀 How the Game Works

The page shows two dice (Player 1 and Player 2).

Every time the page is refreshed, both dice roll automatically.

JavaScript generates random numbers between 1 and 6 for each player.

Based on the dice values:

🏆 The player with the higher number wins

🤝 If both numbers are the same, it’s a draw

The result is displayed by updating the <h1> heading text.

🧠 Dice Rolling Logic (JavaScript)

Generate random numbers:

var randomNumber1 = Math.floor(Math.random() * 6) + 1;
var randomNumber2 = Math.floor(Math.random() * 6) + 1;


Change dice images dynamically:

document.querySelector(".img1").setAttribute("src", "images/dice" + randomNumber1 + ".png");
document.querySelector(".img2").setAttribute("src", "images/dice" + randomNumber2 + ".png");


Decide the winner:

if (randomNumber1 > randomNumber2) {
  document.querySelector("h1").innerHTML = "🚩 Player 1 Wins!";
} else if (randomNumber2 > randomNumber1) {
  document.querySelector("h1").innerHTML = "Player 2 Wins! 🚩";
} else {
  document.querySelector("h1").innerHTML = "It's a Draw!";
}

🛠 Concepts Used

Random number generation in JavaScript

DOM selection using querySelector()

Changing attributes using setAttribute()

Updating text using innerHTML

Basic conditional logic with if...else

📁 Project Structure
Dicee-Game/
│
├── dice.html
├── index.js
└── images/
    ├── dice1.png
    ├── dice2.png
    ├── dice3.png
    ├── dice4.png
    ├── dice5.png
    └── dice6.png

🎯 Purpose of the Project

This project helps beginners understand:

How JavaScript interacts with HTML

How websites can change content dynamically

How to build simple interactive browser games

✨ Refresh the page and let the dice decide the winner!