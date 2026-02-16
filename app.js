
var display = document.getElementById("display")
console.log(display)
var firstnumber = ""
var lastnumber = ""
var operator = ""

function appendnumber(num){
    display.value+= num

}
function setoperator(op){

    if(display.value === "") return

    var last = display.value.slice(-1)

    if(["+","-","*","/","%"].includes(last)){
        display.value = display.value.slice(0,-1) + op
    }
    else{
        display.value += op
    }

    operator = op
}


function calculation(){

    if(display.value === "") return

    var arr = display.value.split(operator)

    if(arr.length < 2) return

    var firstnumber = Number(arr[0])
    var lastnumber = Number(arr[1])

    var result;

    if(operator==="+") result = firstnumber + lastnumber
    else if(operator==="-") result = firstnumber - lastnumber
    else if(operator==="*") result = firstnumber * lastnumber
    else if(operator==="/") result = firstnumber / lastnumber
    else if(operator==="%") result = firstnumber % lastnumber

    display.value = result
}
function percent(){
    if(display.value==="") return
    display.value = Number(display.value)/100
}

function dellast(){
        display.value = display.value.slice(0,-1)

}
function clearall(){
    firstnumber=""
    lastnumber=""
    operator=""
    display.value=""
}
