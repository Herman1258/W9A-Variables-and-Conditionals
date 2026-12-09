// User variables
let age = 25;                 // number
let is_subscribed = true;     // boolean

// Four scenarios
if (age < 18 && !is_subscribed) {
  console.log("The user is younger than 18 and is not subscribed");
} else if (age >= 18 && !is_subscribed) {
  console.log("The user is 18 or older and is not subscribed");
} else if (age < 18 && is_subscribed) {
  console.log("The user is younger than 18 and is subscribed");
} else {
  console.log("The user is 18 or older and is subscribed");
}

// BONUS
let user_points = 120;

if ((is_subscribed && age >= 18) || user_points >= 100) {
  console.log("Special message: thanks for being a valued user!");
}
