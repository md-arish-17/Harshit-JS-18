//some method

const numbers = [3,5,8,9,11]

//agr ek bhi value condition satisfy kregi to true dega
// agr ek bhi value condition satisfy nhi kregi to false dega

const ans = numbers.some((number)=>number % 2 === 0)

console.log(ans)