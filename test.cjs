const test = require('node:test')
const assert = require('node:assert/strict')
const e = require('./public/engine.js').Sentris
const rows = Array.from({length:16}, (_,i)=>i+','+(i+1)).join('\n')
test('CSV accepts ordered data and ignores timestamps',()=>{
 const channels=e.parseCSV('timestamp,R1\n'+rows)
 assert.equal(channels.length,1)
 assert.equal(channels[0].values.at(-1),16)
})
test('Rejects malformed input',()=>{
 for(const csv of ['a,b\n1,2','a,a\n'+rows,'a,b\n'+rows.replace('1,2','1,'),'a,b\n'+rows.replace('1,2','1,NaN')])assert.throws(()=>e.parseCSV(csv))
})
test('Synthetic voltage and constant signal',()=>{
 const result=e.analyze(e.demo()[0].values)
 assert.equal(result.status,'Candidate')
 assert.equal(result.top.name,'Voltage')
 assert.equal(result.top.scale,10)
 assert.equal(e.analyze(Array(96).fill(500)).status,'Unknown')
})
