function tossCoin() {
  return Math.random() > 0.5 ? "heads" : "tails";
}

function fiveHeadsSync() {
  let headsCount = 0;
  let attempts = 0;

  while (headsCount < 5) {
    attempts++;
    const result = tossCoin();
    console.log(result + " was flipped");
    if (result === "heads") {
      headsCount++;
    } else {
      headsCount = 0;
    }
  }
  return "It took " + attempts + " tries to flip five heads in a row.";
}

function fiveHeads() {
  return new Promise((resolve, reject) => {
    let headsCount = 0;
    let attempts = 0;

    function toss() {
      attempts++;
      let result = tossCoin();
      if (result === "heads") {
        headsCount++;
      } else {
        headsCount = 0;
      }

      if (headsCount === 5) {
        resolve("it's solved");
      } else if (attempts >= 100) {
        reject("coin did not flip");
      } else {
        setTimeout(toss, 0);
      }
    }
    setTimeout(toss, 0);
  });
}

async function runFiveHeads() {
  try {
    // your code here!
    const res = await fiveHeads();
    console.log(res);
  } catch (err) {
    // your code here!
    console.log(err);
  }
}

console.log(fiveHeadsSync());

fiveHeads()
  .then((res) => console.log(res))
  .catch((err) => console.log(err))
  .finally(() => {
    runFiveHeads();
  });

console.log("When does this run now?");
