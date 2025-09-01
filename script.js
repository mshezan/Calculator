var numbers = document.querySelectorAll(".number")
var operator =document.querySelectorAll(".operator")
var buttons = document.querySelectorAll(".button")
var answer= document.querySelector("#answer")
var formula=document.querySelector("#formula")

answer.innerHTML="0"
formula.innerHTML=""

for(var i=0;i<numbers.length;i++){
    numbers[i].addEventListener("click",function(){
        var buttonpressed= this.innerHTML;
        if (answer.innerHTML=="0"){
            answer.innerHTML=buttonpressed
        }
        else if(this.innerHTML==="."){
            var pointchecker = answer.innerHTML.includes(".")
            if (pointchecker==true){}
            else{answer.innerHTML=answer.innerHTML.toString()+buttonpressed.toString()}
        }
        else{
            answer.innerHTML=answer.innerHTML.toString()+buttonpressed.toString()
        }
    })
}
var operators=["+","-","x","%","/"]
for (var i=0;i<operator.length;i++){
    operator[i].addEventListener("click",function(){
        if (formula.innerHTML.includes("")){
            if (operators.includes(this.innerHTML)){
                formula.innerHTML=answer.innerHTML.toString()+this.innerHTML.toString()
                answer.innerHTML="0"
            }
            else{answer.innerHTML=answer.innerHTML.toString()+buttonpressed.toString()}
        }
    })
}
for(var i=0;i<buttons.length;i++){
    buttons[i].addEventListener("click",function(){
    var buttonpressed= this.innerHTML;    
        if (formula.innerHTML!=("") && answer.innerHTML!=("") && buttonpressed==="="){
            var checking=formula.innerHTML.slice(-1);            
            evaluate(checking);
            }
        })
    }    
function evaluate(key){
    formula_sliced=formula.innerHTML.slice(0,-1);
    switch (key) {
        case "+":
            answer.innerHTML=Number(formula_sliced)+Number(answer.innerHTML)
            formula.innerHTML=answer.innerHTML
            break;
        case "-":
            answer.innerHTML=Number(formula_sliced)-Number(answer.innerHTML)
            formula.innerHTML=answer.innerHTML
            break;
        case "x":
            answer.innerHTML=Number(formula_sliced)+Number(answer.innerHTML)
            formula.innerHTML=answer.innerHTML
            break;
        case "/":
            answer.innerHTML=Number(formula_sliced)/Number(answer.innerHTML)
            formula.innerHTML=answer.innerHTML
            break;
        case "+":
            answer.innerHTML=Number(formula_sliced)%Number(answer.innerHTML)
            formula.innerHTML=answer.innerHTML
            break;
        default:
            break;
    }   
}
document.querySelector(".ac").addEventListener("click",function(){
    answer.innerHTML="0"
    formula.innerHTML=""
})
