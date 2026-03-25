/* Making an array that has all the possible Hexadecemal values, in Hexa
the count begins with 0, but when reaching 10 it will convert to letters,
so after 9 we will user ABCDEF, we stopped at F because F equals to 15,
and because we started from 0 so the 0 counts and the total from 0 to F(15) is 16,
and the Hexa is 16 based system */
const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

/* Bringing a button fron HTML that has id="btn" */
const btn = document.getElementById("btn");

/* Bringing an item from the page that has a calss called "color" */
const color = document.querySelector(".color");

/* addEventListener asks the browser to watch that button and 
execute the function when user click on it */
btn.addEventListener("click", function() {

    /* Making the color, we used # because any Hexa starts with #
    and we must user let not const because we are changing it's value iside loop */
    let hexColor = "#";

    /* The loop is the most important thing, we used 6 iterate loops
    bacause Hexa is consist of 6 digits like (#A1B2C3) */
    for (let i=0; i<6; i++) {

        hexColor += hex[getRandomNumber()];
        // getRanomNumber() : Bringing a random number not higher than 16
        // hex[getRandomNumber()] : will be hex[3] = 3 OR hex[10] = "A"
        // hexColor += : Means add this letter to the color
        /* The loop will be like that:
            "# "
            "# A"      // Loop 1
            "# A3"     // Loop 2
            "# A3F"    // Loop 3
            "# A3F9"   // Loop 4
            "# A3F9C"  // Loop 5
            "# A3F9C1" // Loop 6
        */
    }

    // Outputting the color Hexa code to the user
    color.textContent = hexColor;

    // Changing the background to that Hexa color
    document.body.style.backgroundColor = hexColor;
});

function getRandomNumber() {
    return Math.floor(Math.random() * hex.length);
    // Math.random : making a random floot number between 0 and 1 (0 => x > 1)
    // If length is 4, then (Math.random() * hex.length) = 0.548*8 OR 0.3941*13
    // Math.floor : Making the number an integer
}

/* 
    Question: How we make the color consists of 3 digits instead of 6? like # ABC ?
    Answer: By Changing the loop iteration from 6 to 3 (i<3)
    */