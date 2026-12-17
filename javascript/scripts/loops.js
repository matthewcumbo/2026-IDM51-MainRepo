let games = ['GTA VI','Warframe','FC 27','Deadlock','Cyberpunk 2077','Gran Turismo','Minecraft','Red Dead Redemption 2','Elden Ring'];

// for(let i = 0; i<5; i++){
//     document.getElementById('games').innerHTML += '<li>'+games[i]+'</li>';
// }

// Be careful when trying to access elements which do not exist
// for(let i = 0; i<50; i++){
//     document.getElementById('games').innerHTML += '<li>'+games[i]+'</li>';
// }

// We can use a variable (such as the length of an array) to stop the loop
for(let i = 0; i<games.length; i++){
    document.getElementById('games').innerHTML += '<li>'+games[i]+'</li>';
}