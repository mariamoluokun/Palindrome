 const input = document.querySelector(".input");
 const checking = document.querySelector(".check");
 const body =  document.querySelector("body");
 function reverseString(str){
   return str.split("").reverse().join("")
 }
 checking.addEventListener("click",function check (){
   const value = input.value;
   const reverse = reverseString(value)
   if(value === reverse){
     alert("P A L I N D R O M E")
     body.style.background = "green";
   }else{                                                                          
    
     alert("Not Today")
   }
   input.value=""
 })