function getData(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Data " + dataId + " fetched!");
            resolve("success");
        }, 1000);
    });
}

async function fetchAllData() {
    await getData(1);
    await getData(2);
    await getData(3);
    console.log("All data fetched!");
}

fetchAllData();
function getData(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Data " + dataId + " fetched!");
            resolve("success");
        }, 1000);
    });
}
//when error occurs
async function fetchAllData() {
    await getData(1);
    await getData(2);
    await getData(3);
    console.log("All data fetched!");
}

fetchAllData();
//api
fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.log(err));
    //fetch->get request ke liye use hota hai, iska use API se data lene (GET) ke liye hota hai
    //data bhejna post
    //update karna put, delete karna delete ke liye hota hai
//Iska use API se data lene (GET), bhejne (POST), update (PUT), delete (DELETE) ke liye hota hai
//npm install axios
//axios.get() → data fetch
//axios.post() → data send
API (Application Programming Interface) ek service / system hota hai jo data provide karta hai.
Data dena aur lena (server se communication)

🔥 2. Axios kya hai?

👉 Axios ek tool / library hai jisse hum API ko call karte hain.
const axios = require("axios");

axios.get("https://jsonplaceholder.typicode.com/posts/1")
    .then((res) => {
        console.log(res.data);
    })
    .catch((err) => {
        console.log(err);
    });
    //using async await
    const axios = require("axios");

async function fetchData() {
    try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/posts/1");
        console.log(res.data);
    } catch (err) {
        console.log(err);*
    }
}

fetchData();
//post request
axios.post("https://jsonplaceholder.typicode.com/posts", {
    title: "Hello",
    body: "This is data",
})
.then(res => console.log(res.data))
.catch(err => console.log(err));