function reverseNumber(Num){
   let  reversed = [];
   for(let i = Num.length-1 ; i>=0; i++){
    reversed.push(Num[i])
   }
 return reversed 
}
let result = reverseNumber([1,2,3,4,5])
console.log(result)