const {chromium}=require('playwright');
(async()=>{let b=await chromium.launch({channel:'msedge'});try{
let p=await b.newPage({viewport:{width:1100,height:800}});p.on('pageerror',console.error);p.setDefaultTimeout(2500)
await p.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href)
await p.click('#reset')
await p.waitForFunction(()=>musicContext.state==='running' && tick>1)
await p.click('#music')
await p.waitForFunction(()=>musicContext.state==='suspended' && !musicTimer)
await p.reload()
await p.waitForSelector('#music[aria-pressed="false"]')
await p.click('#sound')
await p.click('#music')
await p.waitForFunction(()=>!enabled && musicContext.state==='running')
await p.click('#sound')
await p.click('#toggle')
if(await p.isVisible('#keys'))throw Error('hide')
await p.click('#toggle')
await p.screenshot({path:'check.png'})
await p.keyboard.press('1')
if(await p.evaluate(()=>!!frame||lift!==0))throw Error('wrong key jumped')
await p.keyboard.type(await p.evaluate(()=>target.slice(0,4)))
await p.waitForFunction(()=>lift>4&&collected===1)
await p.waitForFunction(()=>!frame&&lift===0)
await p.click('#reset')
if(await p.evaluate(()=>catX!==18||collected))throw Error('reset');console.log(await p.locator('#hint').innerText());await p.click('#reset')
let lastPose=-1;for(let l=0;l<2;l++){
await p.locator('nav button').nth(l).click()
for(let i=0;i<(l?4:5);i++){
for(const [width,height] of [[1024,600],[375,667],[844,390],[1366,768]]){
await p.setViewportSize({width,height})
const overflow=await p.evaluate(()=>[document.querySelector('#keys').getBoundingClientRect().bottom-innerHeight,document.documentElement.scrollWidth-innerWidth])
if(overflow.some(x=>x>0))console.log(l,i,width,overflow)
if(l&&i===0&&width===1024)await p.screenshot({path:'keyboard.png'})
}
let old=await p.evaluate(()=>target)
await p.click('#reset')
let s=await p.evaluate(()=>target)
if(old===s) throw Error('repeat')
if(l&&i>=2){
if(await p.locator('rt').count()!==s.replace(/[，。？]/g,'').length)throw Error('ruby')
await p.screenshot({path:'zh'+i+'.png'})
}
if(l&&i>=2)await p.keyboard.insertText(s)
else if(l)await p.keyboard.type(await p.evaluate(()=>[...target].map(a=>a===' '?a:"1234567890-qwertyuiopasdfghjkl;zxcvbnm,./"[symbols.join('').indexOf(a)]).join('')))
else await p.keyboard.type(s)
await p.waitForSelector('dialog[open]');if(await p.evaluate(()=>collected!==6||lift!==0))throw Error('pickup');const current=await p.evaluate(()=>pose)
if(current===lastPose||!await p.isVisible('#podium'))throw Error('victory')
lastPose=current
if(l===0&&i<3){await p.waitForTimeout(430);await p.locator('dialog').screenshot({path:'victory'+i+'.png'})}
console.log(i,current,await p.locator('#progress').innerText());await p.click('#next')
}}
await p.setViewportSize({width:375,height:700});await p.click('#title');await p.locator('#levels button').nth(2).click();await p.screenshot({path:'mobile.png'});console.log(await p.locator('#loot').innerText())
for(let i=0;i<60&&await p.evaluate(()=>!finished);i++)await p.locator('#keys .lit').first().click()
await p.waitForSelector('dialog[open]');if(!await p.isVisible('dialog'))throw Error('touch typing')
}finally{await b.close()}})()






