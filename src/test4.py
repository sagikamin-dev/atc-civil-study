import asyncio, datetime
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':420,'height':900}); pg=await ctx.new_page()
        await pg.clock.set_fixed_time(datetime.datetime.fromisoformat('2026-11-30T12:30:00+02:00'))
        errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        U='file:///home/claude/app/index.html'
        await pg.goto(U); await pg.wait_for_timeout(400)
        await pg.screenshot(path='/home/claude/v_home.png',full_page=True)
        for ch in ['tech','met','nav','rad','law','maps','charts','a2','a11','d4444','rbook','emg']:
            await pg.goto(U); await pg.wait_for_timeout(150)
            await pg.click(f'.ch [data-les="{ch}"]'); nchk=0
            for s in range(15):
                await pg.wait_for_timeout(50)
                if not await pg.query_selector('#nextStep'): break
                while True:
                    o=await pg.query_selector('#checks .opt:not([disabled])')
                    if o: await o.click(); nchk+=1; continue
                    f=await pg.query_selector('#checks .btn.block:not(.xbtn):not(.locb):not(.askx)')
                    if f: await f.click(); await pg.click('#checks [data-y="1"]'); nchk+=1; continue
                    break
                if ch=='charts' and s==1:
                    await pg.screenshot(path='/home/claude/v_ch1.png', full_page=True)
                    x=await pg.query_selector('#checks .xbtn'); await x.click(); await pg.wait_for_timeout(100)
                    await pg.screenshot(path='/home/claude/v_ch1x.png', full_page=True)
                await pg.click('#nextStep')
            print(ch,'checks',nchk, (await pg.inner_text('.hero'))[:30].replace('\n',' '))
        # practice charts, zoom
        await pg.goto(U); await pg.wait_for_timeout(150)
        await pg.click('.ch [data-pr="charts"]'); await pg.wait_for_timeout(200)
        for i in range(8):
            if await pg.query_selector('.chart'): break
            o=await pg.query_selector('.opt'); 
            if o: await o.click(); await pg.click('#nx')
            else:
                await pg.click('#show'); await pg.click('#yes')
            await pg.wait_for_timeout(80)
        await pg.screenshot(path='/home/claude/v_q.png', full_page=True)
        await pg.click('.chart .zb'); await pg.wait_for_timeout(300)
        await pg.click('#zp'); await pg.click('#zp'); await pg.wait_for_timeout(100)
        await pg.screenshot(path='/home/claude/v_zoom.png')
        await pg.click('#zx')
        opts=await pg.query_selector_all('.opt'); await opts[-1].click(); await pg.wait_for_timeout(100)
        await pg.click('#after .xbtn'); await pg.wait_for_timeout(100)
        await pg.screenshot(path='/home/claude/v_qx.png', full_page=True)
        # exam on law
        await pg.goto(U); await pg.wait_for_timeout(150)
        await pg.click('[data-go="exam"]'); await pg.click('[data-n="10"]'); await pg.click('#startEx'); await pg.wait_for_timeout(150)
        for i in range(10):
            o=await pg.query_selector('.opt'); await o.click(); await pg.click('#nx'); await pg.wait_for_timeout(40)
        await pg.screenshot(path='/home/claude/v_end.png', full_page=True)
        x=await pg.query_selector('.xbtn')
        if x: await x.click()
        await pg.goto(U); await pg.wait_for_timeout(150)
        d=await pg.query_selector('#daily')
        if d: await d.click()
        await pg.wait_for_timeout(200)
        await pg.screenshot(path='/home/claude/v_daily.png', full_page=True)
        print('ERRS',errs)
        await b.close()
asyncio.run(main())
