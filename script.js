// function num (a, b){
//     return a + b
// }

// let numbers = num(15, 5)

// console.log(numbers)
// doshish




// const numbers = [10, 20, 30];

// const news = numbers.map(function(num){
//     return num *10
// })

// console.log(news)
// kopaytiradi




// const numbers = [30, 40, 110, 320,];

// const news = numbers.filter(function(num){
//     return num > 40;
// })

// console.log(news)
// filter



// const numbers = [10, 450, 1, 2, 11, 15, 52];

// numbers.sort(function(a, b){
//     return a - b
// })
// console.log(numbers)
// filter



// const numbers = [10, 8, 1, 6, 9, 11, 540]
// numbers.sort(function(a, b){
//     return b - a
// })
// console.log(numbers)
// filter - 


// const players = [
//     { name: "Messi", goals: 30 },
//     { name: "Ronaldo", goals: 25 },
//     { name: "Mbappe", goals: 40 },
//     { name: "Yamal", goals: 10 }
// ];

// const natija = players
//     .filter(function(player) {
//         return player.goals >= 20;
//     })
//     .map(function(player) {
//         return player.name;
//     })
//     .sort();

// console.log(natija);


const futboolers = [
    { name: 'cristiano', goals:950},
    { name: 'messi', goals: 850},
    { name: 'mbappe', goals:350},
    { name: 'lamine', goals:50},
    { name: 'arda', goals:60}
]

const result = futboolers
.filter(function(futboolers){
    return futboolers.goals >= 51;
})
.map(function(player){
    return player.name;
})
.sort();

console.log(result)



