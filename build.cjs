const fs = require('node:fs')
const path = require('node:path')

const enginePath = path.join(__dirname, 'public', 'engine.js')
const outPath = path.join(__dirname, 'public', 'forest21.js')

if (!fs.existsSync(enginePath)) {
  throw new Error(`Missing required file: ${enginePath}. Upload the public/ folder to GitHub.`)
}

const { buildForest, Sentris } = require(enginePath)
const trees = buildForest()

if (trees.length !== Sentris.MODEL.trees) {
  throw new Error('Incomplete forest')
}

fs.writeFileSync(outPath, 'window.SentrisForest21=' + JSON.stringify(trees) + ';')
console.log('Generated:', outPath)
