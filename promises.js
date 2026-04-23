function getData(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Data " + dataId + " fetched!");
            resolve("success");
        }, 1000);
    });
}

getData(1)
    .then(() => getData(2))
    .then(() => getData(3))
    .then(() => console.log("All data fetched!"))
    .catch((error) => console.error("Error fetching data:", error));
    // promises rejected hoga to catch me jayega
    function getData(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (dataId === 2) {
                reject("Error while fetching data " + dataId);
            } else {
                console.log("Data " + dataId + " fetched!");
                resolve("success");
            }
        }, 1000);
    });
}

getData(1)
    .then(() => getData(2))  // yahan error aayega
    .then(() => getData(3))  // ye run nahi hoga
    .then(() => console.log("All data fetched!")) // ye bhi skip hoga
    .catch((error) => console.error("Error:", error));