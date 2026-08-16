function firstNonRepeatedChar(str) {
   // Write your code here
	let i = 0; 

	while(i < str.length){
      let count = 1;
      let c = str.charAt(i);

      let j = i+1;

      while(j < str.length && c === str.charAt(j)){
        count++;
        j++;
      }

      if(count === 1) return c;
      i = j;
	}
    
    return null;
}
const input = prompt("Enter a string");
alert(firstNonRepeatedChar(input)); 
 