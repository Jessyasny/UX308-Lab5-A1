let currentState = welcoming;

export function handleInput(sInput) {
  return currentState(sInput);
}

export function clearInput(){
  currentState = welcoming;  
}

function welcoming() {
  let aReturn = [];
  currentState = reserving;
  aReturn.push("Welcome to Coffee shop.");
  aReturn.push("Would you like to place an order?");
  return aReturn;
}

function reserving(sInput) {
  let aReturn = [];
  currentState = welcoming
  if (sInput.toLowerCase().startsWith('y')) {
    aReturn.push(`Awesome! We'll start making that for you.`);
    let d = new Date();
    d.setMinutes(d.getMinutes() + 10);
    aReturn.push(`Grab it while it's hot at 321 Coffee Street, it will be ready by ${d.toTimeString()}`);
  } else {
    aReturn.push("Come back and order a drink another day!");
    aReturn.push("Maybe next time");
  }
  return aReturn;
}

