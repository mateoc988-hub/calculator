const txtOp1 = document.getElementById("op1");
const txtOperacion = document.getElementById("operacion");
const txtOp2 = document.getElementById("op2");
const btnCalcular = document.getElementById("calcular");
const pResultado = document.getElementById("resultado");

btnCalcular.addEventListener("click", calcular);

function calcular (){
   
    const operadoracion = txtOperacion.value
    const op1 = txtOp1.value
    const op2 = txtOp2.value

    if(operadoracion == "+" || operadoracion == "-" || operadoracion == "*" || operadoracion == "/"){
       let resultado;
        switch (operadoracion) {
            case "+":
                resultado = parseFloat(op1) + parseFloat(op2);
                break;
            case "-":
                resultado = parseFloat(op1) - parseFloat(op2);
                break;
            case "*":
                resultado = parseFloat(op1) * parseFloat(op2);
                break;
            case "/":
                resultado = parseFloat(op1) / parseFloat(op2);
                break;
        }
pResultado.style.color = "black"
        pResultado.innerText = + resultado

    } else {
        pResultado.style= "color: red"
        pResultado.innerText = "calculo invalido"
           
        }
    }

