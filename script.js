function checkName() {
  const name = document.getElementById("inputName").value

  if (name.toLowerCase() === "leonie") {
    correctIdentity = true
  } else {
    correctIdentity = false
  }

  generateHTML("loading")
  setTimeout(() => {
    generateHTML(correctIdentity)
  }, 5000)
}

function generateHTML(action) {
  if (action === "loading") {
    document.getElementById("content").innerHTML = `
        <img src="img/cat-what.gif" class="loading" />
      <h2>
        Checking identity...
      </h2>
    `
  } else if (action === true) {
    yippie.play()
    document.getElementById("content").innerHTML = `
    <div>
        <img src="img/cat-twerk-this-cat-is-twerking.gif" />
        <img src= "img/ew6wfkm6l5jd1.gif"  />
    </div>
      <h2>
        Congratulations! You are the most epic person in the world!
        </h2>
      <h3>  
        You are the best friend anyone could ever ask for and you are much more appreciated than you could ever imagine! Let's make this an awesome day because you deserve it!
      </h3>
      <div>
         <img src="img/ray-william-johnson-ray-william-johnson-cat.gif" />
        <img src="img/cat-dancing.gif" />
      </div>
    `
  } else {
    boom.play()
    document.getElementById("content").innerHTML = `
      <img src="img/mad-what.gif"/>
      <h2>
        Get the fuck out of here hora!
      </h2>
    `
  }
}

const yippie = new Audio("audio/yippie.mp3")
const boom = new Audio("audio/vine-boom.mp3")

let button = document.getElementById("btnSubmit")
let correctIdentity = false

button.addEventListener("click", checkName)
