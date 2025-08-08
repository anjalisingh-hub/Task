function Duplicates(arr){
let unique = [];
for(let i = 0; i<arr.length; i++){
    if(unique.includes(arr[i])){
        return true
    }else{
      unique.push(arr[i])
    }
}
 return false
}

console.log(Duplicates([1, 2, 4, 5, 3, 4, 1])); 