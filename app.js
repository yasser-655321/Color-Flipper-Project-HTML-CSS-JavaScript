/* Making an array, green and red are colors names, the third color
is a color in RGB form, the fourth color is a Hex form */
const colors = ["green", "red", "rgba(133, 122, 200)", "#f15025"];

/* Bringing a button fron HTML that has id="btn" */
const btn = document.getElementById("btn");

/* Bringing an item from the page that has a calss called "color" */
const color = document.querySelector(".color");

/* addEventListener asks the browser to watch that button and 
execute the function when user click on it */
btn.addEventListener("click", function() {

    // Choosing a random number from getRandomNumber Function
    const randomNumber = getRandomNumber();

    // colors[randomNumber] says: bring index number X from the array
    const randomClolor = colors[randomNumber]; // Assigning the random color to variable

    // Changing the background color by choosing a color from array and make it the background
    document.body.style.backgroundColor = randomClolor;

    // Outputing the color to the user
    color.textContent = randomClolor;
});

function getRandomNumber() {
    return Math.floor(Math.random() * colors.length);
    // Math.random : making a random floot number between 0 and 1 (0 => x > 1)
    // If length is 4, then (Math.random() * colors.length) = 0.548*4 OR 0.3941*4
    // Math.floor : Making the number an integer
}

/*
    colors: saving the colors
    btn: the button itself
    event: watching/waiting the click
    randomNumber: choosing a color
    DOM: changing the page
*/