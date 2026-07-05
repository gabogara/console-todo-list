require("colors");

const showMenu = () => {
  console.clear();
  console.log("===================== ".green);
  console.log("  Select an option   ".green);
  console.log("=====================\n ".green);

  console.log(`${"1.".green}  Create a task`);
  console.log(`${"2.".green}  Show all tasks`);
  console.log(`${"3.".green}  Show all completed tasks`);
  console.log(`${"4.".green}  Show pending tasks`);
  console.log(`${"5.".green}  Mark tasks as completed`);
  console.log(`${"6.".green}  Delete a task`);
  console.log(`${"0.".green}  Exit\n`);


  const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
  })

};

module.exports = { showMenu };
