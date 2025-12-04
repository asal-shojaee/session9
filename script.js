
// q1
const array1=[1, 4, 7, 2, 9, 12]
const odds=[]
for (let m = 0; m < array1.length; m++) {
    if (array1[m] % 2 !== 0) {
        odds.push(array1[m])
        array1.splice(m, 1)
    }

}

console.log( odds);
console.log(array1);



// q3

const array3=[50, 1200, 300, 80, 1500, 500]



const filtereArray3 = array3.filter((value) => value > 100);
console.log(filtereArray3);

for (let i = 0; i < filtereArray3.length; i++) {
  if (filtereArray3[i] > 1000) {
    filtereArray3[i] = filtereArray3[i] * 0.8;
  }
}

console.log(filtereArray3);

let sum=0
for ( i = 0; i< filtereArray3.length; i++) {
sum+=filtereArray3[i]
}
console.log(sum);



// q4
const array4=[10, 20, 10, 30, 20, 40]
let reverse = [];


while (array4.length > 0) {
reverse.push(array4.pop())
}

console.log(reverse);

