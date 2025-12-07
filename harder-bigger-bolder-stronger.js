export function generateLetters() {
  let fz = 11, fw;
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  for (let i = 0; i < 120; i++) {
    const div = document.createElement("div");
    fw = i < 40 ? 300 : i < 80 ? 400 : 600;
    div.textContent = letters[Math.floor(Math.random()*26)];
    div.style.fontSize = `${fz}px`;
    div.style.fontWeight = fw;
    document.body.appendChild(div);
    fz++;
  }
}
