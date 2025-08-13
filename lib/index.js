#!/usr/bin/env node

const { createProjectAction, addComponentAction } = require("./core/actions");
const { helpOptions, program } = require("./core/help-options");

//配置options
helpOptions()

//增加具体功能
program.command("create <name> [...others]")
    .description("create a new project")
    .action(createProjectAction)

program.command("addcpn <name> [...others]")
    .description("add a new component")
    .action(addComponentAction)

//让commander帮忙解析process.argv参数
program.parse(process.argv);


