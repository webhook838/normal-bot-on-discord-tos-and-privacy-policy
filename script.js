const p1 = document.getElementById("p1")
const p2 = document.getElementById("p2")
const p3 = document.getElementById("p3")
const btn = document.getElementById("btn")
const title = document.getElementById("title")
let bool = false

function Switch(to) {
  if (to === "PrPo") {
    title.value = "Privacy Policy"
    p1.textContent = "Privacy Policy"
    p2.textContent = "Do not use this app to invade other users' privacy, that is illegal."
    p3.textContent = "End of Privacy Policy"
    btn.textContent = "See TOS"
    bool = true
  }
  else {
    title.value = "TOS"
    p1.textContent = "TOS"
    p2.textContent = "1: dont break discord tos"
    p3.textContent = "End of TOS"
    btn.textContent = "See Privacy Policy"
    bool = false
  }
}

btn.addEventListener("click", () => {
  if (bool === true) {
    Switch("TOS")
  }
  else {
    Switch("PrPo")
  }
})