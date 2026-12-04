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
import{c as h,d as v,n as w}from"./chunk-RHYUU4FL.mjs";var y=()=>crypto.randomUUID();function D(t){let e=new Uint32Array(1),o=2**32-2**32%t;do crypto.getRandomValues(e);while(e[0]>=o);return e[0]%t}function O(){let t=crypto.getRandomValues(new Uint8Array(32));return Array.from(t,e=>e.toString(16).padStart(2,"0")).join("")}var q=t=>t,B=()=>!1;var u=class extends Error{constructor(e,o,r){super(o),this.status=e,this.code=o,this.detail=r}};function A(t,e,o,r){if(!t)throw new u(e,o,r)}function U(t,e,o,r="INVALID_INPUT"){A(typeof t=="string",400,r);let n=t.trim(),s=[...n].length;return A(s>=e&&s<=o&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u.test(n),400,r),n}var N=720*60*60*1e3,b=t=>t==="en"?"en":"zh";function _(t,e,o){return{id:y(),nickname:U(t.nickname,1,24,"NICKNAME").replace(/[\r\n\t]/g," "),language:b(t.language),enteredAt:new Date(e).toISOString(),storyRead:!1,is_test:!!o}}function P(t,e){return e.language&&(t.language=b(e.language)),e.storyRead===!0&&(t.storyRead=!0),t}function f(t,e){let{activityId:o,demo:r,qicoAsset:n,ai:s,debugKey:a}=t;return{activity:{id:o,name:h("\u5FAA\u7ECF\u8BC6\u672C\u8349","The Herbal Trail"),entryUrl:e,timezone:"Asia/Shanghai",is_test:r},mode:r?"demo":"live",ai:r?"demo":s?.apiKey&&s?.model?"live":"unconfigured",qicoAsset:n,debug:{eligible:!!a,authorized:!1,active:!1,accessAll:!1},visitor:null,level:0,progress:{},cards:[],projects:{},uploads:[],certificate:null,favorites:[]}}var l=new URL("../",import.meta.url),I=document.documentElement.dataset.qicoAsset,d={activityId:"DEMO-001",demo:!0,qicoAsset:I?v(I):null},F="/api/v1/activities/"+d.activityId,x=1,p=new Map,m;function J(t,e){let o=f(d,l.href);return o.visitor=t,{version:x,expiresAt:e,snapshot:o,files:{}}}function Q(){return m??=new Promise((t,e)=>{let o=indexedDB.open("qico-demo:"+l.pathname,1);o.onupgradeneeded=()=>o.result.createObjectStore("visits"),o.onsuccess=()=>t(o.result),o.onerror=e,o.onblocked=e}).catch(()=>{throw m=void 0,new u(503,"STORAGE_UNAVAILABLE")}),m}function W(t,e){return new Promise((o,r)=>{let n=t.transaction("visits",e?"readwrite":"readonly"),s=n.objectStore("visits"),a=s.get("activity"),i;a.onsuccess=()=>{let c=a.result;if(!e){i=c;return}i=(c?.revision??0)===e.revision,i&&s.put({...e,revision:e.revision+1},"activity")},n.oncomplete=()=>o(i),n.onabort=()=>r(new u(503,"STORAGE_UNAVAILABLE"))})}var S=t=>[...t.uploads,...t.certificate?.photos??[]];function X(t,e,o,r){let{incorrect:n,...s}=t,a=e.context(o),i={};for(let c of S(s)){let g=r?.files?.[c.id];if(g instanceof Blob)i[c.id]=g;else{let{bytes:L,mime:R}=e.getUpload(a,c.id);i[c.id]=new Blob([L],{type:R})}}return{version:x,expiresAt:a.session?.expires_at??0,snapshot:s,files:i}}function V(t,e){let o=S(t),r=new Set(o.map(({id:n})=>n));for(let[n,s]of p)r.has(n)||(URL.revokeObjectURL(s),p.delete(n));for(let n of o)p.has(n.id)||p.set(n.id,URL.createObjectURL(e[n.id])),n.url=p.get(n.id);return t}function Y(t){if(!t)return f(d,l.href);let e=t.view;if(e?.version!==x)return null;let o=Date.now();if(e.expiresAt<=o)return f(d,l.href);let{snapshot:r}=e;r.level=w(r).findLastIndex(Boolean)+1,r.activity.entryUrl=l.href,r.qicoAsset=d.qicoAsset;for(let{review:n}of Object.values(r.progress))n?.status==="pending"&&Date.parse(n.expiresAt)<=o&&(n.status="expired");return V(r,e.files)}export{y as a,D as b,O as c,q as d,B as e,u as f,A as g,U as h,N as i,b as j,_ as k,P as l,f as m,l as n,d as o,F as p,J as q,Q as r,W as s,X as t,V as u,Y as v};
