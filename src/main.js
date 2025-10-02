function tokenizar(exp) {
  return exp.match(/\d+|\+|\-|\*|\/|\(|\)/g);
}

// Validar caracteres permitidos
function esValidaSintaxis(exp) {
  return /^[\d+\-*/()\s]+$/.test(exp);
}

// Validar balanceo de paréntesis
function parentesisBalanceados(exp) {
  let balance = 0;
  for (let c of exp) {
    if (c === '(') balance++;
    else if (c === ')') balance--;
    if (balance < 0) return false;
  }
  return balance === 0;
}

function aPostfija(tokens) {
  let salida = [], pila = [];
  const prec = { '+': 1, '-': 1, '*': 2, '/': 2 };
  for (let t of tokens) {
    if (/\d+/.test(t)) salida.push(t);
    else if (t === '(') pila.push(t);
    else if (t === ')') {
      while (pila.length && pila[pila.length - 1] !== '(') salida.push(pila.pop());
      if (!pila.length) throw new Error("Paréntesis desbalanceados");
      pila.pop();
    } else {
      while (pila.length && prec[pila[pila.length - 1]] >= prec[t]) salida.push(pila.pop());
      pila.push(t);
    }
  }
  return salida.concat(pila.reverse());
}

function aPrefija(tokens) {
  let invertidos = [...tokens].reverse().map(t => t === '(' ? ')' : t === ')' ? '(' : t);
  let post = aPostfija(invertidos);
  return post.reverse();
}

function evaluar(exp) {
  try {
    return Function("return " + exp)();
  } catch (e) {
    return "Error en la expresión";
  }
}

document.getElementById("convertir").addEventListener("click", () => {
  const exp = document.getElementById("expresion").value.replace(/\s+/g, "");

  // Validación de expresión
  if (!esValidaSintaxis(exp)) {
    alert("La expresión contiene caracteres inválidos.");
    return;
  }

  if (!parentesisBalanceados(exp)) {
    alert("Los paréntesis están desbalanceados.");
    return;
  }

  try {
    const tokens = tokenizar(exp);
    let t1 = performance.now();
    let inf = exp;
    let t2 = performance.now();
    let t3 = performance.now();
    let post = aPostfija(tokens).join(" ");
    let t4 = performance.now();
    let t5 = performance.now();
    let pre = aPrefija(tokens).join(" ");
    let t6 = performance.now();

    let resultado = evaluar(exp);
    document.getElementById("infija").innerText = `N.I = ${inf} (${(t2 - t1).toFixed(4)} ms)`;
    document.getElementById("postfija").innerText = `N.P (postfija) = ${post} (${(t4 - t3).toFixed(4)} ms)`;
    document.getElementById("prefija").innerText = `N.P (prefija) = ${pre} (${(t6 - t5).toFixed(4)} ms)`;
    document.getElementById("res").innerHTML = `<b>Resultado:</b> ${resultado}`;
  } catch (err) {
    alert("Error al procesar la expresión: " + err.message);
  }
});
