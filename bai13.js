let stocks = [true, false, true];
let some = stocks.some(stock => stock === false);
let every = stocks.every(stock => stock === true);
console.log("Some = ", some);
console.log("Every = ", every);