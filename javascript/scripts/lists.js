// Lists in JS are called Arrays
// Arrays hold a list of values in memory

// This creates an empty array
let users = [];
console.log(users);

// This populates the list with values
users = ['Joe','Jane','Jason','Janet'];
console.log(users);

// We can create an array with values immediately
let colors = ['red','green','blue'];
console.log(colors);

// Accessing a value in an Array based on its position
// P.S. Array positions always start at 0
console.log(colors[0]);

// This shows how many values we have in our array
console.log(colors.length);


// <li>Joe</li>
document.getElementById('users').innerHTML = '<li>'+users[0]+'</li>';
document.getElementById('users').innerHTML += '<li>'+users[1]+'</li>';
document.getElementById('users').innerHTML += '<li>'+users[2]+'</li>';
document.getElementById('users').innerHTML += '<li>'+users[3]+'</li>';
