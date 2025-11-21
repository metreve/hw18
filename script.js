let agePrompt = prompt("Enter Your Age");
let moviePrompt = prompt("Enter Movie Type");
let TODPrompt = prompt("Enter Time Of Day");

let checkDiscount = function (discount, price) {
  if (discount === true) {
    return price * 0.75;
  }
};

let handleTicket = function (age, movie, timeOfDay) {
  if (typeof Number(age) !== "number") {
    console.error("Provided age is not a valid number");
  }

  if (
    typeof movie === "string" &&
    movie.toLowerCase() !== "3d" &&
    movie.toLowerCase() !== "regular"
  ) {
    console.error("Invalid movie type provided (expecting 3D or Regular)");
  } else if (typeof movie !== "string") {
    console.error(
      "Provided movie type is not a string (expecting 3D or Regular)"
    );
  }

  if (
    typeof timeOfDay === "string" &&
    timeOfDay.toLowerCase() !== "matinee" &&
    timeOfDay.toLowerCase() !== "evening"
  ) {
    console.error(
      "Invalid time of day provided (expecting Matinee or Evening)"
    );
  } else if (typeof timeOfDay !== "string") {
    console.error(
      "Provided movie type is not a string (expecting 3D or Regular)"
    );
  }

  // აქ switch case ვერ მოვიფიქრე როგორ გამეკეთებინა ამიტომ if else გამოვიყენე
  let handlePrice = function (Age) {
    let finalized = 0;

    if (age === 10 || age < 10) {
      finalized = 5;
    } else if (age > 10 && age <= 65) {
      finalized = 15;
    } else {
      finalized = 10;
    }

    if (timeOfDay.toLowerCase() === "evening") {
      finalized = finalized + 5;
    }

    if (movie.toLowerCase() === "3d") {
      finalized = finalized + 5;
    }

    // false - არ არის ფასდაკლება
    checkDiscount(false, finalized);

    return finalized;
  };

  price = handlePrice(age);

  return "თქვენი ბილეთის ფასი არის " + price + " ლარი";
};

console.log(
  "ასაკი: " +
    agePrompt +
    "; კინოს ტიპი: " +
    moviePrompt +
    "; დღის დრო: " +
    TODPrompt
);

console.log(handleTicket(agePrompt, moviePrompt, TODPrompt));
const outputText = document.getElementById("outputText");
outputText.textContent = handleTicket(agePrompt, moviePrompt, TODPrompt);
