const { Command } = require("commander");
const program = new Command();


const helpOptions = () => {
  //获取当前版本号
  const version = require("../../package.json").version;
  //设置版本号，提示命令
  program.version(version, "-v, --version");

  //其他option
  program.option("-w, --watch", "watch the code change");
  program.option("-d, --dest <dest>", "set the dest folder");

  program.on("--help", () => {
    console.log("");
    console.log("  first");
    console.log("  second");
  });
};

module.exports = {
    helpOptions,
    program

};
