import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const git=(target,args)=>execFileSync('git',[...(target?['--git-dir=.git-publication-sha1']:[]),...args],{maxBuffer:64*1024*1024})
const commits=target=>git(target,['rev-list','--reverse','--topo-order','main']).toString().trim().split('\n')
const source=commits(false),published=commits(true)
assert.equal(source.length,published.length,'History length differs')
const mapping=new Map(source.map((id,i)=>[id,published[i]])),cache=new Map()
const digest=(target,id)=>{
 const key=`${target}:${id}`
 if(!cache.has(key)) cache.set(key,createHash('sha256').update(git(target,['cat-file','blob',id])).digest('hex'))
 return cache.get(key)
}
let files=0
for(let i=0;i<source.length;i++) {
 const metadata=(target,id)=>git(target,['cat-file','commit',id]).toString().split('\n').filter(line=>!line.startsWith('tree ')&&!line.startsWith('parent ')).join('\n')
 assert.equal(metadata(false,source[i]),metadata(true,published[i]),'Commit metadata differs')
 const parents=(target,id)=>git(target,['show','-s','--format=%P',id]).toString().trim().split(' ').filter(Boolean)
 assert.deepEqual(parents(false,source[i]).map(id=>mapping.get(id)),parents(true,published[i]),'History ancestry differs')
 const entries=(target,id)=>git(target,['ls-tree','-rz','--full-tree',id]).toString().split('\0').filter(Boolean).map(entry=>{
  const tab=entry.indexOf('\t'),[mode,type,blob]=entry.slice(0,tab).split(' ')
  assert.equal(type,'blob','Unexpected non-file tree entry')
  return [entry.slice(tab+1),mode,digest(target,blob)]
 })
 const expected=entries(false,source[i]),actual=entries(true,published[i])
 assert.deepEqual(expected,actual,'Versioned file content differs')
 files+=expected.length
}
console.log(`${source.length} commits and ${files} file versions identical across Git formats.`)
