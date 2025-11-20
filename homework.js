process.stdin.on("data", (chunk) => {
//   console.log(getAllPrimeUptoN(chunk.toString()));
//   console.log(sumOfAllPrimeUptoN(chunk.toString()));
//   console.log(isTwinPrime(chunk.toString()));
//   console.log(getfibonacciUptoN(chunk.toString()));
//   console.log(getfibonacciInGivenRange(chunk.toString()));
//   console.log(sumOfEvenFibonacciNumberUptoN(chunk.toString()));
  console.log(isSumOfTwoConsecutiveFibonacciPrime(chunk.toString()));
//   console.log(getFirstNPrimeFibonacciNumber(chunk.toString()));
});

// 1.Print All Prime Numbers up to N
function getAllPrimeUptoN(input) {
  const n = parseInt(input);
  let arr = [];
 let num=2
  while (num <=n) {
    let prime=true
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i == 0) prime=false;
    }
    if(prime) arr.push(num)
    num++
  }
  return arr;
}

// 2.Sum of All Prime Numbers till N
function sumOfAllPrimeUptoN(input) {
  const n = parseInt(input);
  let sum=0
 let num=2
  while (num <=n) {
    let prime=true
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i == 0) prime=false;
    }
    if(prime) sum+=num
    num++
  }
  return sum;
}

// 3.Check if Two Numbers are Twin Primes
function isTwinPrime(input) {
    let [a,b]=input.split(' ')
  a = parseInt(a);
  b = parseInt(b);
let primeA=true
let primeB=true
    for (let i = 2; i <= Math.sqrt(a); i++) {
      if (a % i == 0) primeA=false;
    }
    for (let i = 2; i <= Math.sqrt(b); i++) {
      if (b % i == 0) primeB=false;
    }


  return Math.abs(a-b)===2 && primeA && primeB ? 'Twin' :'Not Twin' ;
}

// 4.Print All Fibonacci Numbers up to a Given Limit
function getfibonacciUptoN(input) {
let n=parseInt(input)
let arr=[0]
let j=1
let k=0
let q

while(n>=j){ 
q=j+k
k=j
arr.push(j) 
j=q 
}
return arr
}

// 5.Generate Fibonacci Numbers Within a Range
function getfibonacciInGivenRange(input) {
    let [n1,n2]=input.split(' ')
 n1=parseInt(n1)
 n2=parseInt(n2)
let arr=[0]
let j=1
let k=0
let q
if(n1>0) arr=[]
while(n2>=j){ 
q=j+k
k=j
if(j>=n1)
arr.push(j) 
j=q 
}
return arr
}

// 6.Find the Sum of Even Fibonacci Numbers up to N Terms
function sumOfEvenFibonacciNumberUptoN(input) {
let n=parseInt(input)
sum=0
let j=1
let k=0
let q

for(let i=1;i<n;i++){ 
q=j+k
k=j
if(j%2==0)
sum+=j
j=q 
}
return sum
}

// 7.Check if the Sum of Two Consecutive Fibonacci Numbers is Prime
function isSumOfTwoConsecutiveFibonacciPrime(input) {

}

// 8.Print First N Prime Fibonacci Numbers
function getFirstNPrimeFibonacciNumber(input) {
let n=parseInt(input)
let arr=[]
let j=1
let k=0
let q
let primeCount=0
while(primeCount<n){ 
q=j+k
k=j
let prime=true
for(let i=2;i<= Math.sqrt(j);i++){
    if(j%i ==0) prime=false
}
if(prime && j!=1){
arr.push(j)
primeCount++}
j=q 
}
return arr
}
