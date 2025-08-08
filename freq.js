
function frequency(n){
    let target = 4;
    let count = 0;
    for(let i=0;i<n.length;i++){
       if(n[i]==target){
           count++;
       }
    }
    return count
}
console.log(frequency([1,4,3,4,2,6,7]));