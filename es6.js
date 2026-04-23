// //call backhell
// // sync in order execute in sequence
// console.log("Hello, World!");
// console.log("This is a simple console log statement.");
// //asynchronous
// ffun jo dusreeas argspass hocsll bsc
// //call back in synchronous
// function calc(a,b){
//     console.log(a+b);
// }
// function sum(a,b,callback){
//     const res = a + b;
//     callback(res);
// }

// sum(5, 3, calc);
// getdata(() => {
function hello() {
    console.log("Hello!");
}

setTimeout(hello, 1000);

function getdata(dataId,getdataCallback){
    setTimeout(() => {
        console.log("Data" + dataId + " fetched!");
       if( getdataCallback){
        getdataCallback();
       }
    }, 1000);
}
getdata(1,()=>{
    getdata(2 ,()=>{
        getdata(3,()=>{
            console.log("All data fetched!");
        });
    });
});


