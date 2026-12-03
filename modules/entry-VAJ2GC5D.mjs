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
import{c as g,f as d,g as h,i as E,k as y,l as T,p as l,q as V,r as b,s as p,u as j,v as q}from"./chunk-O4UDV6MR.mjs";import"./chunk-SOYI5WU2.mjs";async function I(s,e){if(!s.startsWith(l+"/"))return null;let t=s.slice(l.length),i=e.method==="GET"&&t==="/bootstrap",a=e.method==="POST"&&t==="/join",u=e.method==="PATCH"&&t==="/profile",n=e.method==="POST"&&t==="/browser-reset";if(!i&&!a&&!u&&!n)return null;let w=await b();for(let m=0;m<2;m++){let o=await p(w);if(o?.pending&&!o.view)return null;let r=q(o);if(!r)return null;if(i||a&&r.visitor)return Response.json(r);if(u&&!o?.pending)return null;let S=Date.now();(u||n)&&(h(r.visitor,401,"SESSION_REQUIRED"),h(new Headers(e.headers).get("X-Qico-Visitor")===r.visitor.id,409,"SESSION_CHANGED"));let f=a||n,v=n?r.visitor:JSON.parse(e.body),R=f?y(v,S,!0):T(r.visitor,v);n&&(R.storyRead=!0);let c=V(R,f?S+E:o.view.expiresAt),A={revision:o?.revision??0,token:f?g():o.token,pending:!0,view:c};if(await p(w,A))return n&&j(c.snapshot,c.files),Response.json(c.snapshot,{status:a?201:200})}throw new d(409,"STALE_VISIT")}async function D(s,e){try{let t=await I(s,e);if(t)return t;let{demoRequest:i}=await import("./demo-JRPNRABV.mjs");return i(s,e)}catch(t){if(t instanceof d)return Response.json({error:t.code},{status:t.status});throw t}}export{D as demoRequest};
