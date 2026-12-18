import { createHash } from "node:crypto"
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { spawnSync } from "node:child_process"
import path from "node:path"

const rootDir = process.cwd()
const pkgPath = path.join(rootDir, "package.json")
const lockPath = path.join(rootDir, "package-lock.json")
const nodeModulesDir = path.join(rootDir, "node_modules")
const hashFile = path.join(nodeModulesDir, ".deps-hash")

function computeDepsHash() {
  const hash = createHash("sha256")
  hash.update(readFileSync(pkgPath))
  hash.update("\0")
  if (existsSync(lockPath)) {
    hash.update(readFileSync(lockPath))
  }
  return hash.digest("hex")
}

function hasAllDeclaredPackages(pkg) {
  const declared = { ...pkg.dependencies, ...pkg.devDependencies }
  return Object.keys(declared).every((name) =>
    existsSync(path.join(nodeModulesDir, ...name.split("/"), "package.json")),
  )
}

const pkg = JSON.parse(readFileSync(pkgPath, "utf8"))
const currentHash = computeDepsHash()

if (
  existsSync(nodeModulesDir) &&
  hasAllDeclaredPackages(pkg) &&
  existsSync(hashFile) &&
  readFileSync(hashFile, "utf8").trim() === currentHash
) {
  process.exit(0)
}

console.log("Dependências desatualizadas ou ausentes. Executando npm install...")
const result = spawnSync("npm install", { stdio: "inherit", shell: true })

if (result.error || result.status !== 0) {
  process.exit(result.status ?? 1)
}

if (existsSync(nodeModulesDir)) {
  writeFileSync(hashFile, computeDepsHash())
}
