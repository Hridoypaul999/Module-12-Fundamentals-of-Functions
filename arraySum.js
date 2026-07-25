const numbers = [25,45,62,45,96,78];
let sum = 0;
for(const num of numbers){
    // console.log(num);
    sum = sum + num;
    // console.log(sum);
}
console.log(sum)


function sumOfArray(array){
    console.log('inside the function',array)
    let sum = 0;
    for(const num of array){
        const sum = sum + num;

    }
    return sum;
}
