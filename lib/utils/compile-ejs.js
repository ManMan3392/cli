const ejs = require("ejs")
const path = require("path")


const compileEjs = (tempName, data) => {
    return new Promise((resolve, reject) => {
        //获取当前模板的路径
        const tempPath = `../template/${tempName}`
        const absolutePath = path.resolve(__dirname, tempPath)

        ejs.renderFile(absolutePath, data, (err, res) => {
            if (err) {
                console.log(err);
                reject(err)
                return
            }
            resolve(res)
        })
    })
}

module.exports = {
    compileEjs
}
