// Relays sign-in calls to the hosted sign-in service so its cookie belongs to this site.
const UP='https://ep-bold-dawn-bgvs5vzh.neonauth.c-9.eu-central-1.aws.neon.tech/neondb/auth/';
const OK={GET:['get-session','token','token/anonymous'],POST:['sign-in/email','sign-up/email','sign-out','email-otp/verify-email','email-otp/send-verification-otp','request-password-reset','reset-password']};
async function relay(req){const p=new URL(req.url).searchParams.get('p')||'',no={'Cache-Control':'no-store','Content-Type':'application/json'};
 if(!OK[req.method]?.includes(p))return new Response('{"message":"Not found"}',{status:404,headers:no});
 const h=new Headers({Accept:'application/json'});for(const k of ['content-type','cookie','origin','user-agent'])if(req.headers.get(k))h.set(k,req.headers.get(k));
 const body=req.method=='POST'?await req.text():undefined;if(body&&body.length>5000)return new Response('{"message":"Too large"}',{status:413,headers:no});
 let r;try{r=await fetch(UP+p,{method:req.method,headers:h,body,redirect:'manual'})}catch(e){return new Response('{"message":"The sign-in service did not answer. Please try again."}',{status:502,headers:no})}
 const o=new Headers(no);if(r.headers.get('set-auth-jwt'))o.set('set-auth-jwt',r.headers.get('set-auth-jwt'));
 for(const c of r.headers.getSetCookie())o.append('Set-Cookie',c.replace(/;\s*Partitioned/i,'').replace(/;\s*Domain=[^;]*/i,'').replace(/SameSite=None/i,'SameSite=Lax'));
 return new Response(await r.text(),{status:r.status,headers:o})}
export const GET=relay,POST=relay;
