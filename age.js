function checkAge(age){
    if(age >=18){
        const multi = age*age*age*age;
        
        
        return multi;
    }
    else{
        return "minor";
    }
}

const intro = checkAge(112);
console.log(intro);