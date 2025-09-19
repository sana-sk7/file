function runCode() {
  const code = document.getElementById("code").value;
  const output = document.getElementById("output");

  try {
    const result = eval(code);
    output.innerText = result === undefined ? 'Code executed.' : result;
  } catch (error) {
    output.innerText = "Error: " + error.message;
  }
}