const hads = prompt("یک عدد را حدس بزن");
const number = Number(hads);
if(number<=100&&number>=1){
    console.log("حدس تان درست است")
}
else{
    console.log("حدس تان اشتباه است")
}
// 
// const number1 = 15;
// const number2 = 15;
// if(number1>number2){
//     console.log("عدد اول بزرگتر است")
// }
// else if(number1<number2){
//     console.log("عدد دوم بزرگتر است")
// }
// else{
//     console.log("عدد با هم مساوی است")
// }
// 
const number1 = 15;
const number2 = 15;
number1>number2?"عدد اول بزرگتر است":number1<number2?"عدد دوم بزرگتر است":"عدد با هم مساوی است";

// 
const a = 9;
const b = 8;
if(a%b===0){
    console.log("عدد بخش پذیر است")
}
else{
    console.log("عدد بخش پذیر نیست")
}
// 
