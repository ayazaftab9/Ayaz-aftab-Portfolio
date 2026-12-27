// One short idle measurement, no scrolling listeners, no user-device profiling.
export function classifyMotion(samples, reduced=false, saveData=false){
 if(reduced)return 'reduced';
 if(saveData||samples.length<12)return 'light';
 const a=samples.filter(x=>Number.isFinite(x)&&x>0).sort((x,y)=>x-y);
 if(a.length<12)return 'light';
 const mid=a[Math.floor(a.length/2)], p90=a[Math.min(a.length-1,Math.ceil(a.length*.9)-1)];
 const late=a.filter(x=>x>25).length/a.length;
 return mid<=22.2&&p90<=28&&late<=.2?'full':'light';
}
export function installMotionTier(){
 const root=document.documentElement, media=window.matchMedia('(prefers-reduced-motion: reduce)');
 let raf=0, timer=0, idle=0, last=0, lastRun=-Infinity, running=false, stopped=false;
 const saveData=()=>Boolean(navigator.connection?.saveData);
 const apply=(tier)=>{root.dataset.motionTier=tier};
 const cancel=()=>{window.cancelAnimationFrame(raf);clearTimeout(timer);if(idle&&'cancelIdleCallback' in window)window.cancelIdleCallback(idle);idle=0;running=false};
 function run(){
  if(stopped||running||document.hidden)return;
  if(media.matches||saveData()){apply(media.matches?'reduced':'light');return}
  if(performance.now()-lastRun<15000)return;
  running=true;lastRun=performance.now();last=0;const samples=[];
  const finish=()=>{cancel();if(!stopped)apply(classifyMotion(samples,media.matches,saveData()))};
  const read=(t)=>{if(document.hidden){cancel();return}if(last)samples.push(t-last);last=t;if(samples.length>=18)finish();else raf=requestAnimationFrame(read)};
  timer=window.setTimeout(finish,1000);raf=requestAnimationFrame(read);
 }
 function schedule(){if(stopped||document.hidden)return;if(media.matches||saveData()){cancel();apply(media.matches?'reduced':'light');return}if('requestIdleCallback' in window)idle=window.requestIdleCallback(run,{timeout:650});else timer=window.setTimeout(run,200)}
 const change=()=>{cancel();lastRun=-Infinity;apply(media.matches?'reduced':'light');schedule()};
 const visibility=()=>{if(document.hidden)cancel();else schedule()};
 apply(media.matches?'reduced':'light');schedule();
 media.addEventListener('change',change); document.addEventListener('visibilitychange',visibility);
 return()=>{stopped=true;cancel();media.removeEventListener('change',change);document.removeEventListener('visibilitychange',visibility)};
}
export function motionBehavior(){return document.documentElement.dataset.motionTier==='full'?'smooth':'auto'}
