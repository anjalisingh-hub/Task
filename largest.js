 function large(n){
    let max = 0;
   for(let i=0;i<n.length;i++){
      if(n[i]>max){
        max= n[i];
      }
   }
   return max;
}
console.log(large([199,4,5,50,9]));