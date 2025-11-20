process.stdin.on('data',(chunk)=>{
    // console.log(isPrime(chunk.toString()));
    // console.log(isCoprime(chunk.toString()));
    // console.log(fibonacciSeriesUptoN(chunk.toString()));
    // console.log(NthFibonacciNumber(chunk.toString()));
    console.log(isInFibonacciSeries(chunk.toString()));
})

// 1.Check if a Number is Prime
function isPrime(input){
const num=parseInt(input)

for(let i=2;i<=Math.sqrt(num);i++){
if(num%i ==0)
    return 'Not Prime'
}
return 'Prime'
}

// 2.Check if two Numbers are Co-Prime
function isCoprime(input){
let [a,b]=input.split(' ')
 a=parseInt(a)
 b=parseInt(b)
let divisor=a<b?a:b 
let dividend=a>b?a:b
while(dividend%divisor !==0){ //used Euclidean Algorithm
    remainder=dividend%divisor
    dividend=divisor
    divisor= remainder
}
return divisor==1 ? 'Co-prime' :'Not Co-Prime'
}

// 3.Print Fibonacci Series up to N Terms
function fibonacciSeriesUptoN(input){
let n=parseInt(input)
let arr=[0]
let j=1
let k=0
let q
for(let i=1;i<n;i++){ //in Each loop, at starting k is previous and j is current And at end k is current and j is coming next
 q=j+k
k=j //k is current fibocci num
arr.push(j) //or arr.push(k)
j=q //j is next k which is sum of current k plus previous k
}
return arr
}

// 4.Find the Nth Fibonacci Number
function NthFibonacciNumber(input){
let n=parseInt(input)
let arr=[0]
let j=1
let k=0
let q
for(let i=1;i<n;i++){
q=j+k //next k (sum of current fib(j) and prev fibb (k))
k=j
j=q
}
return  k
}

// 5.Check if a Number Belongs to the Fibonacci Series
function isInFibonacciSeries(input){
let n=parseInt(input)
if(n==0 || n ==1)
    return 'Yes'
let j=1
let k=0
let q
while(n>=j){
q=j+k 
k=j
if(j==n) return 'Yes'
j=q
}
return  'No'
}



