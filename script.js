// // let student={
// //     name:"KArtik",
// //     age:22,
// //     email:"ksnekar2021@gmail.com"
// //     };

// // for(let i in student){
// //     console.log(student[i]);
// // }

// let string="jssanvskjs";
// let c=0;
// for(let i of string){
//     console.log(i);
//     c++;
// }
// console.log(c);

// let a=78;
// a=90;
// console.log(a);

// let obj={
//     name:"kartik",
//     age:22, 
//     email:"ksnekar2021@gmail.com"
// };

// console.log(`my name is ${obj.name} and my email id is ${obj.email}`);

// let a=[1,2,3,45,6,77,];
// a.splice(2,3,0,6,5);
// console.log(a);

// function sum(a,b){
//     console.log(a+b);
// };
// sum(3,5);


// const sum=(c,d)=>{
//     return c+d;
// };
// let v=sum(3,5);;
// console.log(v);



// function vowels(str){
//    let c=0;
//     for(let i of str){
//         if(i=='a' || i=='e' || i=='i' || i=='o' || i=='u' || i=='A' || i=='E' || i=='I' || i=='O' || i=='U'){
//             c++;
//         }

//     }
//     return c;
// };
// let v=vowels("nbhnjnjnae");
// console.log(v);

// arr=[1,2,3,4,5,6,7,8,9];
// arr.forEach((val)=>{
//     console.log(val*val);
// });

arr=[1,2,3,4,5,6,7,8,9];
let newarr=arr.map((vl)=>{
    return vl;
});
console.log(newarr);