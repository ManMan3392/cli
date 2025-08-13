// lib/utils/exec-command.js
const { spawn } = require("child_process");

/**
 * 执行终端命令（跨平台）
 * @param {string} command 要执行的命令（如 pnpm、npm、git）
 * @param {string[]} args 命令参数（如 ['install']）
 * @param {object} options spawn 选项
 */
const execCommand = (command, args, options = {}) => {
  return new Promise((resolve, reject) => {
    // 在 Windows 下 .cmd 或 .exe 需要 shell:true 才能执行
    const childProcess = spawn(command, args, { shell: true, ...options });

    // 输出子进程的日志到主进程
    childProcess.stdout.pipe(process.stdout);
    childProcess.stderr.pipe(process.stderr);

    // 监听进程退出
    childProcess.on("close", (code) => {
      if (code !== 0) {
        reject(new Error(`Command failed: ${command} ${args.join(" ")}`));
      } else {
        resolve();
      }
    });

    childProcess.on("error", (err) => {
      reject(err);
    });
  });
};

module.exports = {
  execCommand,
};
