function addition(){
    let inputOne=document.getElementById("first").value;
    let inputTwo=document.getElementById("second").value;
    inputOne = Number(inputOne);
    inputTwo = Number(inputTwo);
    let ans=inputOne+inputTwo;

    helper(ans);
}

function subtraction(){
    let inputOne=document.getElementById("first").value;
    let inputTwo=document.getElementById("second").value;
    inputOne = Number(inputOne);
    inputTwo = Number(inputTwo);
    let ans=inputOne-inputTwo;

    helper(ans);
}


function multiplication(){
    let inputOne=document.getElementById("first").value;
    let inputTwo=document.getElementById("second").value;
    inputOne = Number(inputOne);
    inputTwo = Number(inputTwo);
    let ans=inputOne*inputTwo;

    helper(ans);
}



function division(){
    let inputOne=document.getElementById("first").value;
    let inputTwo=document.getElementById("second").value;
    inputOne = Number(inputOne);
    inputTwo = Number(inputTwo);
    let ans=inputOne/inputTwo;

    helper(ans);
}


function power(){
    let inputOne = document.getElementById("first").value;
    let inputTwo = document.getElementById("second").value;

    inputOne = Number(inputOne);
    inputTwo = Number(inputTwo);

    let ans = 1;

    for(let i = 0; i < inputTwo; i = i + 1){
        ans = inputOne * ans;
    }

    helper(ans);
}
function doClear(){
    document.getElementById("first").value="";
    document.getElementById("second").value="";
    document.getElementById("output").innerHTML="";
}

function helper(ans){
    if(ans<0){
        document.getElementById("output").style.color = "red";
    }else {
        document.getElementById("output").style.color = "black";
    }
    document.getElementById("output").innerHTML = String(ans);
}


