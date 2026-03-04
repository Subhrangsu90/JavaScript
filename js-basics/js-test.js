// const chaiOrder = new Promise((resolve, reject) => {
// 	setTimeout(() => resolve("☕ Chai Arrived!"), 3000);
// });
// console.log(chaiOrder);

// chaiOrder.then((message) => {
// 	console.log(message);
// });
setTimeout(() => console.log("Timeout"), 0);

Promise.resolve().then(() => console.log("Promise"));

console.log("I am Hero");
const thenable = {
	then(resolve) {
		resolve("Followed thenable result");
	},
};

Promise.resolve(thenable).then(console.log);
