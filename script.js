function show(value){
            document.getElementById("result").value += value;
        }

function answer(){
            let x = document.getElementById("result").value;
            document.getElementById("result").value = eval(x);
}

function clearResult(){
            document.getElementById("result").value = "";
}

