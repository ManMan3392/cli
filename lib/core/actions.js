// lib/core/actions.js
const { VUE_REPO } = require("../config/repo");
const { promisify } = require("util");
const { execCommand } = require("../utils/exec-command");
const download = promisify(require("download-git-repo"));
const path = require("path");
const { compileEjs } = require("../utils/compile-ejs");
const { writeFile } = require("../utils/write-file");
const { program } = require("./help-options");
const fs = require('fs');


/**
 * 创建新项目
 * @param {string} project 项目名
 */
const createProjectAction = async (project) => {
  try {
    console.log(`🚀 正在从模板仓库下载项目：${VUE_REPO} ...`);
    await download(VUE_REPO, project, { clone: true });
    console.log(`✅ 项目下载完成：${project}`);

    // 获取正确的 pnpm / npm 命令
    const commandName = process.platform === "win32" ? "pnpm.cmd" : "pnpm";
    const projectPath = path.resolve(process.cwd(), project);

    console.log(`📦 正在安装依赖...`);
    await execCommand(commandName, ["install"], { cwd: projectPath });

    console.log(`🔧 安装完成，启动开发服务器...`);
    await execCommand(commandName, ["run", "dev"], { cwd: projectPath });
  } catch (error) {
    console.error(`❌ 出错了：`, error.message || error);
    console.log("💡 可能是网络问题，请稍后重试。");
  }
};

const addComponentAction = async (cpnname) => {
    const result = await compileEjs("index.jsx.ejs",{
        name: cpnname,
        lowername: cpnname.toLowerCase()
    })
    const dest = program.opts().dest || "src/components"
    // 确保目录存在
    await fs.promises.mkdir(dest, { recursive: true });
    await writeFile(`${dest}/${cpnname}.jsx`, result)
    console.log(`✅ 组件创建完成：${cpnname}`);

}

module.exports = {
  createProjectAction,
  addComponentAction,
};
