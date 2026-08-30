const fs = require('fs')
const path = require('path')
const root = path.join(__dirname, 'src')
const skip = new Set(['navbar.jsx', 'navbar.baseline.jsx'])
let n = 0

function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name)
    if (e.isDirectory()) walk(p)
    else if (/\.(jsx|css|js)$/.test(e.name) && !skip.has(e.name)) {
      let t = fs.readFileSync(p, 'utf8')
      let ntxt = t
        .replaceAll('#f4f0e8', '#eef2f7')
        .replaceAll('#efe6d6', '#e4ecf6')
        .replaceAll('#ebe3d4', '#e8eef5')
        .replaceAll('#fffdf8', '#ffffff')
        .replaceAll('#1c2430', '#0f172a')
        .replaceAll('font-display ', '')
        .replaceAll(' font-display', '')
      if (ntxt !== t) {
        fs.writeFileSync(p, ntxt)
        n++
        console.log(path.relative(root, p))
      }
    }
  }
}

walk(root)
console.log('updated', n)
