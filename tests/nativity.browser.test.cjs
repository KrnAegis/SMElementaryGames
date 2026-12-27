/* Optional browser verification: requires Playwright and a Chromium installation. */
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
(async()=>{
 const server=http.createServer((req,res)=>{let p=path.join(root,decodeURIComponent(req.url.split('?')[0]==='/'?'/index.html':req.url.split('?')[0]));if(!p.startsWith(root+path.sep)){res.writeHead(403).end();return;}try{res.setHeader('Content-Type',p.endsWith('.css')?'text/css':p.endsWith('.js')?'text/javascript':'text/html');res.end(fs.readFileSync(p));}catch{res.writeHead(404).end();}});await new Promise(r=>server.listen(0,'127.0.0.1',r));
 let browser;try{
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--disable-crash-reporter']});
 const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const click=a=>page.locator(`[data-action="${a}"]`).first().click();
 const stored=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('bibleEmoji.game.v1')));


 const t=a=>page.locator(`[data-trivia="${a}"]`).first().click();
 const saved=k=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),k);
 const christmas=()=>saved('bibleNativity.game.v1');
 const choose=d=>page.locator(`[data-trivia="draw"][data-difficulty="${d}"]`).click();
 await page.goto(`http://127.0.0.1:${server.address().port}/`);
 assert.equal(await page.locator('.game-card').count(),3);assert.equal(await page.locator('.christmas-lights i').count(),18);assert((await page.locator('h1').innerText()).includes('Joy to the world'));
 await page.screenshot({path:path.join(root,'christmas-home-preview.png'),fullPage:true});
 for(const [width,height] of [[1920,1080],[1366,768],[1024,768],[768,1024],[390,844]]){await page.setViewportSize({width,height});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`Christmas hub overflows at ${width}`);}
 await page.setViewportSize({width:1440,height:1000});
 // A pre-existing standard game must remain independent.
 await click('trivia-new');await page.locator('#trivia-setup-form button[type="submit"]').click();await choose('easy');await t('reveal');await t('correct');const before=await saved('bibleTrivia.game.v1');assert.equal(before.teams[0].score,100);await t('home');
 await click('christmas-new');assert((await page.locator('.eyebrow').first().textContent()).includes('Birth of Jesus'));assert.equal(await page.locator('#trivia-team-count option').count(),4);
 for(const count of ['1','2','3','4']){await page.selectOption('#trivia-team-count',count);assert.equal(await page.locator('.team-edit').count(),Number(count));}
 assert.deepEqual(await page.locator('[name="limit"] option').evaluateAll(a=>a.map(o=>Number(o.value))),[10,15,20,30,40]);await page.selectOption('[name="limit"]','40');await page.fill('[name="team0"]','Christmas Stars');await page.locator('#trivia-setup-form button[type="submit"]').click();
 assert.equal((await christmas()).limit,40);assert.deepEqual(await page.locator('.difficulty-choice small').allTextContents(),['15 questions left','15 questions left','10 questions left']);
 for(const [d,team,points] of [['easy',0,100],['hard',3,300],['medium',1,200]]){await choose(d);const g=await christmas();assert(g.rounds.at(-1).question.id.startsWith('nativity-'));assert.equal(g.rounds.at(-1).question.difficulty,d);assert.equal(await page.locator('.trivia-answer').count(),0);await t('reveal');await page.selectOption('#trivia-award-team',String(team));await t('correct');assert.equal((await christmas()).teams[team].score,points);assert.equal(await page.locator('.trivia-question,.trivia-answer').count(),0);assert.equal(await page.locator('[data-trivia="draw"]').count(),3);}
 await t('undo');assert.equal((await christmas()).teams[1].score,0);assert(await page.locator('.trivia-answer').isVisible());await page.selectOption('#trivia-award-team','1');await t('correct');assert.equal((await christmas()).teams[1].score,200);
 await page.screenshot({path:path.join(root,'christmas-game-preview.png'),fullPage:true});
 await page.reload();await click('christmas-continue');assert.equal((await christmas()).rounds.length,3);assert.deepEqual((await christmas()).teams.map(t=>t.score),[100,200,0,300]);assert.equal(await page.locator('[data-trivia="draw"]').count(),3);
 await t('home');await click('trivia-continue');assert.equal((await saved('bibleTrivia.game.v1')).teams[0].score,100);assert.equal((await saved('bibleTrivia.game.v1')).rounds.length,1);await t('home');await click('christmas-continue');
 // Cancel replacement; it must retain both games and their separate scores.
 await t('home');await click('christmas-new');await page.locator('#trivia-setup-form button[type="submit"]').click();assert((await page.locator('dialog').innerText()).includes('Birth of Jesus'));await t('close');await t('home');await click('christmas-continue');assert.equal((await christmas()).rounds.length,3);
 // Consume the hard pool first and verify the exhausted level is disabled.
 let g=await christmas();while(g.rounds.filter(r=>r.question.difficulty==='hard').length<10){await choose('hard');await t('skip');g=await christmas();}assert(await page.locator('[data-trivia="draw"][data-difficulty="hard"]').isDisabled());
 while((await christmas()).rounds.length<40){await page.locator('[data-trivia="draw"]:not([disabled])').first().click();await t('skip');}
 g=await christmas();assert.equal(new Set(g.rounds.map(r=>r.question.id)).size,40);assert(g.rounds.every(r=>r.question.id.startsWith('nativity-')));await t('results');assert((await page.locator('.winner').innerText()).includes('Team Yellow'));
 await t('replay');assert.equal((await christmas()).limit,40);assert((await christmas()).teams.every(t=>t.score===0));await choose('easy');await t('skip');await t('end');await t('confirm-end');assert((await page.locator('.winner').innerText()).includes('share the win'));
 // Portable offline play, reduced motion, touch layout, and keyboard shortcut.
 await t('home');await page.context().setOffline(true);await click('christmas-new');await page.locator('#trivia-setup-form button[type="submit"]').click();await choose('medium');
 for(const [width,height] of [[1366,768],[768,1024],[390,844]]){await page.setViewportSize({width,height});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));}
 await page.keyboard.press('r');assert(await page.locator('.trivia-answer').isVisible());await t('help');assert((await page.locator('dialog').innerText()).includes('Birth of Jesus'));await t('close');await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.locator('.christmas-lights i').first().evaluate(el=>getComputedStyle(el).animationName),'none');
 assert.deepEqual((await saved('bibleTrivia.game.v1')).teams,before.teams);assert.equal(await page.locator('script[src],link[rel="stylesheet"]').count(),0);assert.deepEqual(errors,[]);
 console.log('PASS: Christmas hub/theme, 40-question game, 1–4 teams, 100/200/300 scoring, hidden answered question, Undo, refresh, isolated regular Trivia saves, cancelled replacement, exhaustion, no repeats, replay, ties, responsive layout, reduced motion, keyboard and offline play; no JavaScript errors.');
 }finally{if(browser)await browser.close();server.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
