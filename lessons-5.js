// სავარჯიშო 1: 
// 1. შექმენი ცვლადი "name" შენი სახელით.
// 2. შექმენი ცვლადი "age" შენი ასაკით.
// 3. დაბეჭდე ისინი ერთ წინადადებაში console.log–ით.

let My_name="mari";
let age=34;
let fullname="hi my name is" + " "+ My_name +" "+ age;
console.log(fullname);

// სავარჯიშო 2: 
// 1. შექმენი ორი ცვლადი: a = 10, b = 3
// 2. დაბეჭდე მათი ჯამი, სხვაობა, ნამრავლი, გაყოფა და ნაშთი.

let a = 10;
let b = 3;
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);

//სავარჯიშო 3: 
//1. გვაქვს x = 5, y = 10
//2. შეამოწმე x > 3 და y > 5 ჭეშმარიტია თუ მცდარი
//3. შეამოწმე x < 3 ან y < 5 ჭეშმარიტია თუ მცდარი

let x = 5;
let y = 10;
console.log(x > 3 && y > 5);


let t = 5;
let z = 10;
console.log(t < 3 || z < 5);

//სავარჯიშო 4: შეამოწმე მნიშვნელობები ჭეშმარიტია თუ მცდარი
// 1. 0, "", null, undefined, NaN, "Hello", 123
// 2. გამოიყენე Boolean() რომ გაიგო რომელი არის true და რომელი false.

console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(NaN));
console.log(Boolean("Hello"));
console.log(Boolean(123));

// სავარჯიშო 5:
// დაწერე ფუნქცია "square" რომელიც იღებს რიცხვს და აბრუნებს მის კვადრატს.
// მაგალითი: square(5) -> 25

function square(a){
    return a**2
}
console.log(square(10));


function square(a){
    return a*a
}
console.log(square(7));

// სავარჯიშო 6:
// დაწერე ფუნქცია "repeatAction" რომელიც იღებს სხვა ფუნქციას და რიცხვ n-ს, და ასრულებს იმ ფუნქციას n-ჯერ.
// მაგალითი: repeatAction(() => console.log("გამარჯობა"), 3)
// უნდა დაბეჭდოს "გამარჯობა" 3-ჯერ.

function repeatAction(repeat,n){
if(n<=0){
    return;
};
repeat();
repeatAction(repeat,n-1)
}

repeatAction(() => console.log("გამარჯობა"), 3);

// სავარჯიშო 7:
// დაწერე ფუნქცია "calculate" რომელიც იღებს ორ რიცხვს და ოპერაციას
// მაგალითი:
// calculate(4, 2, +) -> 6
// calculate(4, 2, *) -> 8

function calculate(a,b,operation){
    if (operation === '+'){
        return a+b;
    }else if (operation ==='-'){
        return a-b
    } else if (operation === '*'){
        return a*b
    }else if (operation === '/'){
        return a/b
    }else {
        return 'es operacia ucnobia'
    }
}
console.log(calculate(5,5,'*'));

//სავარჯიშო 8:
//დაწერე ფუნქცია რომელიც პარამეტრად მიიღებს ორ რიცხვს და დააბრუნებს ამ ორ რიცხვს შორის რენდომ რიცხვს

function rand(min,max){
    let rangeSize = max - min + 1;
    let randomInRange = Math.floor(Math.random() * rangeSize);
    let result = randomInRange + min;
    
    return result;


}

console.log(rand(5,20));


// დაწერე ფუნქცია "capitalize" რომელიც სიტყვის პირველ ასოს დიდად წერს.
// მაგალითი: capitalize("cat") -> Cat

function capitalize(str){
    if(!str){
        return ""
    }
    const firstLetter = str[0];
    const restOfString = str.slice(1);
    return firstLetter.toUpperCase() + restOfString;
}
console.log(capitalize('mari'));


// 10

function toFahrenheit(celsius){
    let firstStepResult = celsius * 1.8;
    let finalResult = firstStepResult + 32;
    return finalResult;
}

console.log(toFahrenheit(10));