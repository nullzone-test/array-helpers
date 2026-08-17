const assert=require('assert');
function chunk(a,s){if(!Array.isArray(a))return[];const r=[];for(let i=0;i<a.length;i+=s)r.push(a.slice(i,i+s));return r}
assert.deepStrictEqual(chunk([1,2,3,4,5],2),[[1,2],[3,4],[5]]);
assert.deepStrictEqual(chunk(null,2),[]);
console.log('passed');
// haiku45
