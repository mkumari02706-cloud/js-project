const URL = "https://cat-fact.herokuapp.com/facts";
const factPara = document.querySelector("#fact");
const btn = document.querySelector("#btn");

const getFacts = async () => {
  console.log("getting data.....");

  try {
    let response = await fetch(URL);
    let data = await response.json();

    console.log(data);
    factPara.innerText = data[2].text;
  } catch (error) {
    console.log("Error:", error);
  }
};

btn.addEventListener("click", getFacts);
//
function getFacts() {
  fetch(URL)
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      factPara.innerText = data[2].text;
    })
    .catch((error) => {
      console.log("Error:", error);
    });
}

// btn.addEventListener("click", getFacts);
// //const randomIndex = Math.floor(Math.random() * data.length);
// factPara.innerText = data[randomIndex].text; 