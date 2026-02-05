let x = 7;
if (x > 0) 
{console.log("Then x is positive.");}
else if (x < 0) {console.log("Then x is negative."); }
else {console.log("x is zero.")}

var day = 2;
switch (day) {
    case 1 :
        console.log('Monday');
        break;
    case 2 :
        console.log('Tuesday');
        break;
    case  3 :
        console.log('Wednesday');
        break;
    case 4 :
        console.log('Thursday');
        break;
    case 5 :
        console.log('Friday');
        break;
    case 6 :
        console.log('Saturday');
        break;
    case 7 :
        console.log('Sunday');
}

for (let i = 1; i <= 5; i++) {
    console.log(i)
}


let i = 1;
while (i <= 5) { 
 console.log(i); i++;
 }



let j = 1; 
do {
 console.log(j); j++; 
} while (j <= 5);


for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        break; // Exit the loop when i = 3
    }
    console.log(i);
}


for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue; // Exit the loop when i = 3
    }
    console.log(i);
}



let globalVar = "I'm global!";
 
function scopeExample() {
    let localVar = "I'm local!";
    // Access globalVar and localVar inside the function

    console.log(localVar);

    console.log(globalVar);
    
    
}

console.log(localVar);

