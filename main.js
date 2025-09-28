// დავალება 1.


// function numF(...numbers){
//     if (numbers.length <= 2){
//     return "Please enter that 2 numbers";
// }

// const sumFirstTwo = numbers [0] + numbers [1];
// const productRest = numbers 
//                       .slice(2)
//                       .reduce((accumulator, currentValue) => accumulator * currentValue, 1);

// return [sumFirstTwo, productRest];
// }

// const result = numF(4, 1, 3, 1, 2);
// console.log("Result:", result);


// დავალება 2.

// const user = {
//     banks: [
//         {}, //Just a placeholder
//         {}, //Another placeholder
//         {
//             address:{
//                 city: "Example City"
//             }
//         }
//     ]
// };

// function getCityFromUser (user){
//     const { banks } = user;
//     if (banks && banks[2] && banks[2].address){
//         const { city } = banks[2].address;
//         return city;
//     }
//     return undefined;
// }

// დავალება 3.

const originalObject = {
    name: "Elene",
    age: 22,
    address: {
        city: "Kutaisi",
        country: "Sakartvelo"
    },
    hobbies: ["reading", "gamiing"],
    nestedObject: {
        prop1: "value1",
        prop2: "value2"
    }
};

function deepCopywithSpread(obj){
    const copedObject = {
        ...obj,
        address: {...obj.address},
        hobbies: [...obj.hobbies],
        nestedObject: {...obj.nestedObject}
    };
    return copedObject;



}

 const newObject = deepCopywithSpread(originalObject);
 console.log(originalObject.address.city); 
 console.log(originalObject.hobbies.length);