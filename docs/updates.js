export function watchUpdates(version) {
 let checking=false, navigating=false;
 async function check() {
  if(checking||navigating||document.visibilityState==='hidden')return;
  checking=true;
  try {
   const url=new URL('./release.json',location.href);
   url.searchParams.set('check',Date.now());
   const response=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(10000)});
   if(!response.ok)return;
   const latest=(await response.json()).version;
   if(!/^\d+\.\d+\.\d+$/.test(latest)||latest===version)return;
   const target=new URL(location.href);
   // One automatic navigation per advertised version; never loop on a stale deployment.
   if(target.searchParams.get('updated')===latest)return;
   target.searchParams.set('updated',latest);
   target.searchParams.set('release',latest);
   target.searchParams.set('refresh',Date.now());
   navigating=true;
   location.replace(target.href);
  } catch { /* An offline sheet remains usable. */ }
  finally {checking=false;}
 }
 document.addEventListener('visibilitychange',check);
 window.addEventListener('online',check);
 window.addEventListener('pageshow',check);
 navigator.serviceWorker?.addEventListener('controllerchange',check);
 const button=document.querySelector('#refresh-button');
 if(button)button.onclick=async()=>{
  button.disabled=true;
  try {await (await navigator.serviceWorker?.getRegistration('./'))?.update();}catch{}
  const url=new URL(location.href);url.searchParams.set('refresh',Date.now());
  location.replace(url.href);
 };
 void check();
}
