// Run with Node.js. Evaluate only the logic model, without browser UI.
const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const html = fs.readFileSync(__dirname + '/index.html','utf8')
function section(start,end) {
  const a = html.indexOf(start), b = html.indexOf(end,a+1)
  assert(a>=0 && b>a, 'Missing model section '+start)
  return html.slice(a,b)
}
const model = section('const gates=', '// A task') +
  section('const chapters=', 'function testBoard') +
  section('function place(type)', 'function openBuild') +
  section('function tip()', 'function guidePanel')
vm.runInNewContext(model + `
function paint(){}
function $(){return null}
const localStorage={setItem(){}}
let total=0
assert.equal(course.length,36)
for (task of course) {
  nodes=[];pending=null
  for(let i=0;i<100;i++){
    const t=tip()
    if(t.add){
      if(task.limit)assert(['Switch','Lamp',task.limit].includes(t.add))
      place(t.add)
    }else if(t.from){
      pin(t.from,-1)
      pin(t.to,t.p)
    }else break
  }
  assert.equal(problem(),'',task.title)
  const tests=rows()
  assert.equal(tests.length,2**task.inputs.length)
  for(const test of tests) assert(test.pass,task.title+' '+JSON.stringify(test))
  total+=tests.length
}
assert.equal(total,300)
task=null;nodes=[];undoStack=[];pending=null
place('NOT');place('NOT')
pin(1,-1);pin(2,0);pin(2,-1);pin(1,0)
assert(feedback.includes('loop'))
assert.equal(get(1).ins[0],null)
rewind()
assert.equal(get(2).ins[0],null)
rewind(false)
assert.equal(get(2).ins[0],1)
console.log('Passed',course.length,'builds,',total,'input cases, loop protection and undo/redo.')
`, {assert,console})
