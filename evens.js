// const numbers = [3,20,27,30,55,60,53];
// const evens=[];
// const odds=[];
// for(const num of numbers){
//     if(num % 2 === 0){
//         console.log(num);
//          evens.push(num);
//     }
//     else{
//         odds.push(num);
//     }
   

// }
// console.log(evens);
// console.log(odds);




// const numbers = [3,20,27,30,55,60,53];



function getEvenNumber(array){
    const evens =[];
    for(const num of array){

        if(num % 2 === 0){
            evens.push(num);
        }
    
    }
    return evens;
}

const boll = [100,300,20,400,500,600,15,23,3,16,1]
const prokash = getEvenNumber(boll)
console.log(prokash);