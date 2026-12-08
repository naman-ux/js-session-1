
for (let i = 0; i < 3; i++) {

 }console.log(i);            //output: ReferenceError: i is not defined. The variable i is declared with let, which has block scope, so it is not accessible outside the for loop.

 

for (var j = 0; j < 3; j++) {        //output: 3

 }console.log(j);
