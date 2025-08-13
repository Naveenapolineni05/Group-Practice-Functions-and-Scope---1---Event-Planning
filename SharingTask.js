//Task 1 : Generate attendee badge
function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

function formatString(name, role) {
  return (`Name: ${name}, Role: ${role}`);
}


function generateBadge(name, role) {
  let capitalRole = capitalize(role);
  return formatString(name, capitalRole);
}

console.log(generateBadge("Alice", "speaker"));

//Task 2 : Calculate Event Cost
function calculateBaseCost(attendees, costPerAttendee) {
  return (attendees * costPerAttendee); 
}

function isEligibleForDiscount(attendees) {
  return (attendees > 100);
}

function applyDiscount(baseCost) {
  return (baseCost * 0.9); 
}

function calculateEventCost(attendees, costPerAttendee) {
  let baseCost = calculateBaseCost(attendees, costPerAttendee);
  if (isEligibleForDiscount(attendees)){
    return applyDiscount(baseCost);
  }
  return baseCost;
}

console.log(calculateEventCost(80, 50));
console.log(calculateEventCost(100, 50));
console.log(calculateEventCost(120, 50));

//Task 3 : Validate Email
function isValidEmail(email) {
   return email.includes("@") && email.includes(".");
}

console.log(isValidEmail("studentemailcom"));