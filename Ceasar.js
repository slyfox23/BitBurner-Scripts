// ceaser decryption 

function caesarLeft([text, shift]) {
  const k = ((shift % 26) + 26) % 26;            // normalize the shift into 0..25
  return text.toUpperCase().replace(/[A-Z]/g, c =>
    String.fromCharCode(((c.charCodeAt(0) - 65 - k + 26) % 26) + 65)
  );
}

console.log(caesarLeft(["", 18]));
// XIABM LMJCO DQZCA UIKZW XZQVB
