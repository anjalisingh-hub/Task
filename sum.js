let arr = [2,5,7,1,6]
 equal = 8
 for(let i = 0; i<arr.length; i++){
    for(let j= i; j<arr.length; j++){
        if(arr[i]+ arr[j]=== equal) {
            console.log(`Pair :(${arr[i]}, ${arr[j]})`);
        }
    }
 }