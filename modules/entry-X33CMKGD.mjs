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
import{c as h,f as c,g as u,i as S,k as v,l as R,p as g,q as E,r as V,s as d,v as y}from"./chunk-B3CMWH3R.mjs";import"./chunk-IEVJ2PQN.mjs";async function q(i,t){let e=i.slice(g.length),s=t.method==="GET"&&e==="/bootstrap",o=t.method==="POST"&&e==="/join",a=t.method==="PATCH"&&e==="/profile";if(!s&&!o&&!a)return null;let f=await V();for(let p=0;p<2;p++){let n=await d(f);if(n?.pending&&!n.view)return null;let r=y(n);if(!r)return null;if(s||o&&r.visitor)return Response.json(r);if(a&&!n?.pending)return null;let w=JSON.parse(t.body),l=Date.now();a&&(u(r.visitor,401,"SESSION_REQUIRED"),u(new Headers(t.headers).get("X-Qico-Visitor")===r.visitor.id,409,"SESSION_CHANGED"));let T=o?v(w,l,!0):R(r.visitor,w),m=E(T,o?l+S:n.view.expiresAt),j={revision:n?.revision??0,token:o?h():n.token,pending:!0,view:m};if(await d(f,j))return Response.json(m.snapshot,{status:o?201:200})}throw new c(409,"STALE_VISIT")}async function O(i,t){try{let e=await q(i,t);if(e)return e;let{demoRequest:s}=await import("./demo-CSJRV26P.mjs");return s(i,t)}catch(e){if(e instanceof c)return Response.json({error:e.code},{status:e.status});throw e}}export{O as demoRequest};
