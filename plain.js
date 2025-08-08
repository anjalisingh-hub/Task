function p(string){
    let str = "";
    for(let i=string.length-1;i>=0;i--){
        str+=arr[i];
    }
    if(string== str){
        return "palindrome number";
    }
    else{
        return "not palindrome number"
    }
}
let plain= p("madam");
console.log(plain)