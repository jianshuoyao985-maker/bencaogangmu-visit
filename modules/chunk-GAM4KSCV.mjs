/* sql.js · MIT License
MIT license
===========

Copyright (c) 2017 sql.js authors (see AUTHORS)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.



# Some portions of the Makefile taken from:
Copyright 2017 Ryusei Yamaguchi

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
import{c as h,d as x}from"./chunk-L7UPR36N.mjs";var u=class extends Error{constructor(t,e,s){super(e),this.status=t,this.code=e,this.detail=s}};function w(i,t,e,s){if(!i)throw new u(t,e,s)}function S(i,t,e,s="INVALID_INPUT"){w(typeof i=="string",400,s);let o=i.trim(),r=[...o].length;return w(r>=t&&r<=e&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u.test(o),400,s),o}function f(i,t){let{activityId:e,demo:s,qicoAsset:o,ai:r,debugKey:c}=i;return{activity:{id:e,name:h("\u5FAA\u7ECF\u8BC6\u672C\u8349","The Herbal Trail"),entryUrl:t,timezone:"Asia/Shanghai",is_test:s},mode:s?"demo":"live",ai:s?"demo":r?.apiKey&&r?.model?"live":"unconfigured",qicoAsset:o,debug:{eligible:!!c,authorized:!1,active:!1,accessAll:!1},visitor:null,level:0,progress:{},cards:[],projects:{},uploads:[],certificate:null,favorites:[]}}var l=new URL("../",import.meta.url),A=document.documentElement.dataset.qicoAsset,d={activityId:"DEMO-001",demo:!0,qicoAsset:A?x(A):null},B="/api/v1/activities/"+d.activityId,b=1,p=new Map,m;function T(){return m??=new Promise((i,t)=>{let e=indexedDB.open("qico-demo:"+l.pathname,1);e.onupgradeneeded=()=>e.result.createObjectStore("visits"),e.onsuccess=()=>i(e.result),e.onerror=t,e.onblocked=t}).catch(()=>{throw m=void 0,new u(503,"STORAGE_UNAVAILABLE")}),m}function j(i,t){return new Promise((e,s)=>{let o=i.transaction("visits",t?"readwrite":"readonly"),r=o.objectStore("visits"),c=r.get("activity"),n;c.onsuccess=()=>{let a=c.result;if(!t){n=a;return}n=(a?.revision??0)===t.revision,n&&r.put({...t,revision:t.revision+1},"activity")},o.oncomplete=()=>e(n),o.onabort=()=>s(new u(503,"STORAGE_UNAVAILABLE"))})}var y=i=>[...i.uploads,...i.certificate?.photos??[]];function D(i,t,e,s){let{incorrect:o,...r}=i,c=t.context(e),n={};for(let a of y(r)){let v=s?.files?.[a.id];if(v instanceof Blob)n[a.id]=v;else{let{bytes:g,mime:U}=t.getUpload(c,a.id);n[a.id]=new Blob([g],{type:U})}}return{version:b,expiresAt:c.session?.expires_at??0,snapshot:r,files:n}}function L(i,t){let e=y(i),s=new Set(e.map(({id:o})=>o));for(let[o,r]of p)s.has(o)||(URL.revokeObjectURL(r),p.delete(o));for(let o of e)p.has(o.id)||p.set(o.id,URL.createObjectURL(t[o.id])),o.url=p.get(o.id);return i}function P(i){if(!i)return f(d,l.href);let t=i.view;if(t?.version!==b)return null;let e=Date.now();if(t.expiresAt<=e)return f(d,l.href);let{snapshot:s}=t;s.activity.entryUrl=l.href,s.qicoAsset=d.qicoAsset;for(let{review:o}of Object.values(s.progress))o?.status==="pending"&&Date.parse(o.expiresAt)<=e&&(o.status="expired");return L(s,t.files)}export{u as a,w as b,S as c,f as d,l as e,d as f,B as g,T as h,j as i,D as j,L as k,P as l};
