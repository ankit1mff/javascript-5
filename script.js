

// function myfunction(msg){
//     console.log(msg);
//     console.log("welcome ankit");
// }
//  myfunction("i love js");


// function sum(a,b){
//    return a+b;
// }
// const arrowSum = (x,y) => {
//     return a+b;
// };


// function countvowels(str){
//     let count=0
//     for(const char of str){
//         if(char==="a"|| char==="e"|| char==="i"|| char==="o"||char==="u"){
//             count++
//         }
//     }
// console.log(count);
// }



// const countvow = (str) => {
//     let count=0
//     for(const char of str){
//         if(char==="a"|| char==="e"|| char==="i"|| char==="o"||char==="u"){
//             count++
//         }
//     }
// console.log(count);
// }


// let arr=[1,2,33,4,5]
// arr.forEach((num)=>{
//     console.log(num*num);

// });

// let nums=[1,2,3,4,5]
// let newarr = nums.map((val)=>{
//    return val*val;
// });
// console.log(newarr);


// let mark=[2,4,6,8,7,5,3,1,10,9,];
// let mymark = mark.filter((val)=>{
//     return val % 2 !== 0;
// });

// console.log(mymark);




// let mark= [81,93,03,94,97,54,76,82];

// let newarray = mark.filter((val)=>{
//    return val > 90;
// });
// console.log(newarray);


let n = prompt("enter a number");
let arr=[];

for(let i=1; i<n;i++){
    arr[i-1] = i;

}
console.log(arr);

let sum = arr.reduce((res,curr)=>{
    return res+curr;
});
console.log(sum);

let fec = arr.reduce((res,curr)=>{
    return res*curr;
});
console.log(fec);