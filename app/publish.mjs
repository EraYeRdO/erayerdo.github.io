// Derlenen siteyi deponun köküne kopyalar: index.html ve static/ (eski static/ silinir).
import { cpSync, rmSync } from "node:fs"
rmSync("../static", { recursive: true, force: true })
cpSync("../dist/index.html", "../index.html")
cpSync("../dist/static", "../static", { recursive: true })
rmSync("../dist", { recursive: true, force: true })
console.log("index.html ve static/ güncellendi")
