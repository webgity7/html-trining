// variables.

let para=document.getElementById('para');           // htmlElement
let paraClientDetails=para.getClientRects();       //this function returning para height, width... as array
let actualParaHeight=paraClientDetails[0].height;  // extracting the height
let paraLength=para.innerText.length;              //total letters

let html=`<div style="float:right; height:clamp( ${actualParaHeight}px ,0px,230px); display:block;  width:150px; max-height:230px; "></div>`

let startingIndex=0;

function addFloatBox(number){

/*
	l=50,n=10 -> a={0,(50-10)} & b=(50-10)
	a={0 to 40} b={40}
*/


let a=para.innerText.substring(startingIndex,paraLength-number);
let b=para.innerText.substring(paraLength-number); 
para.innerHTML=a+html+b;


}


addFloatBox(1700);