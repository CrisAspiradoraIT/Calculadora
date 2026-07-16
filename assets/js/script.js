let display = document.getElementById("display");
let result = document.getElementById("result");
let historyList = document.getElementById("historyList");

let history = [];

function appendValue(value) {
  if (display.innerText === "0") {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
}

function clearDisplay() {
  display.innerText = "0";
  result.innerText = "Resultado: 0";
}

function sinGrados(x) {
  return Math.sin(x * Math.PI / 180);
}

function cosGrados(x) {
  return Math.cos(x * Math.PI / 180);
}

function tanGrados(x) {
  return Math.tan(x * Math.PI / 180);
}

function raizN(numero, indice = 2) {

  if (indice <= 0) {
    throw new Error("Índice inválido");
  }

  if (numero < 0 && indice % 2 === 0) {
    throw new Error("Raíz no válida");
  }

  return Math.pow(numero, 1 / indice);
}

function convertirPorcentaje(operation) {

  operation = operation.replace(/(\d+)([+-])(\d+)%/g, function(match, base, operador, porcentaje) {

    let valor = `(${base}*${porcentaje}/100)`;

    return `${base}${operador}${valor}`;

  });


  operation = operation.replace(/(\d+)([*\/])(\d+)%/g, function(match, base, operador, porcentaje) {

    return `${base}${operador}(${porcentaje}/100)`;

  });


  return operation;
}

function calculateResult() {
  try {
    let operation = display.innerText;

    operation = operation.replace(/root\(/g, "raizN(");
    operation = operation.replace(/sqrt\(/g, "Math.sqrt(");
    operation = operation.replace(/log\(/g, "Math.log10(");
    operation = operation.replace(/ln\(/g, "Math.log(");
    operation = operation.replace(/abs\(/g, "Math.abs(");
    operation = operation.replace(/exp\(/g, "Math.exp(");
    operation = operation.replace(/sin\(/g, "sinGrados(");
    operation = operation.replace(/cos\(/g, "cosGrados(");
    operation = operation.replace(/tan\(/g, "tanGrados(");
    operation = convertirPorcentaje(operation);

   
    let answer = eval(operation);
    console.log(operation);

    answer = Number(answer.toFixed(10));

    result.innerText = "Resultado: " + answer;

    addHistory(display.innerText + " = " + answer);

  } catch (error) {
    result.innerText = "Resultado: Error";


  }
}

function addHistory(operation) {
  history.unshift(operation);

  if (history.length > 5) {
    history.pop();
  }

  historyList.innerHTML = "";

  history.forEach(function(item) {

    let li = document.createElement("li");

    li.innerText = item;

    li.onclick = function() {
      display.innerText = item.split(" = ")[0];
    };

    historyList.appendChild(li);

  });
}

function toggleTheme() {
  document.body.classList.toggle("light");
}

function openHelp() {
  document.getElementById("helpModal").style.display = "block";
}

function closeHelp() {
  document.getElementById("helpModal").style.display = "none";
}

window.onclick = function(event) {

  let modal = document.getElementById("helpModal");

  if (event.target == modal) {
    modal.style.display = "none";
  }

}


function showHelp(operation) {

  let content = document.getElementById("helpContent");

  let help = {

    raiz: {
      title: "Raíz n-ésima",
      description: "Permite calcular la raíz de un número utilizando cualquier índice.",
      format: "root(numero,indice)",
      example: "root(27,3) = 3"
    },

    log: {
      title: "Logaritmo base 10",
      description: "Calcula el logaritmo de un número en base 10.",
      format: "log(numero)",
      example: "log(100) = 2"
    },

    ln: {
      title: "Logaritmo natural",
      description: "Calcula el logaritmo natural utilizando la base e.",
      format: "ln(numero)",
      example: "ln(10)"
    },

    sin: {
      title: "Seno",
      description: "Calcula el seno de un ángulo en grados.",
      format: "sin(numero)",
      example: "sin(90) = 1"
    },

    cos: {
      title: "Coseno",
      description: "Calcula el coseno de un ángulo en grados.",
      format: "cos(numero)",
      example: "cos(60) = 0.5"
    },

    tan: {
      title: "Tangente",
      description: "Calcula la tangente de un ángulo en grados.",
      format: "tan(numero)",
      example: "tan(45) = 1"
    },

    abs: {
      title: "Valor absoluto",
      description: "Obtiene el valor absoluto de un número.",
      format: "abs(numero)",
      example: "abs(-8) = 8"
    },

    exp: {
      title: "Exponencial",
      description: "Eleva el número e a una potencia determinada.",
      format: "exp(numero)",
      example: "exp(2)"
    },

    porcentaje: {
      title: "Porcentaje",
      description: "Calcula un porcentaje de una cantidad.",
      format: "cantidad%porcentaje",
      example: "200%15 = 30"
    }

  };


  content.innerHTML = `

    <h3>${help[operation].title}</h3>

    <p>
      <strong>Explicación:</strong><br>
      ${help[operation].description}
    </p>

    <p>
      <strong>Formato:</strong><br>
      ${help[operation].format}
    </p>

    <p>
      <strong>Ejemplo:</strong><br>
      ${help[operation].example}
    </p>

  `;

}