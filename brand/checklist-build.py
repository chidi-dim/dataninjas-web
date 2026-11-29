import html, pathlib
NM='/home/claude/dataninjas-web/node_modules/@fontsource/'
logo=pathlib.Path('/home/claude/dataninjas-web/brand/dataninjas-logo-light.svg').read_text()
logo_dark=pathlib.Path('/home/claude/dataninjas-web/brand/dataninjas-logo-dark.svg').read_text()
S=[
 ("Licensing & capacity","Get this wrong and you pay for capacity you don't use, or hit a renewal you can't make.",[
  ("Do you know which Power BI licences you have today (Pro, Premium Per User, Premium capacity) and when each renews?",""),
  ("If you're on a Power BI Premium P SKU, do you have a plan to move to Fabric capacity before your renewal date?","P SKUs are no longer sold or renewed."),
  ("Do you have a rough idea of the Fabric capacity size (F SKU) your workloads need?",""),
  ("Do you know how many people only view reports, compared with how many build them?","On F64 and larger, report viewers don't need their own Pro licence. This often changes the maths."),
  ("Is one named person accountable for capacity cost and usage?",""),
 ]),
 ("Your data today","You can't plan a move until you know what you're moving.",[
  ("Do you have a list of your data sources (databases, business apps, files, APIs) and who owns each one?",""),
  ("Do you know which reports and datasets are actually used, and which can be retired?","Retiring unused content first can cut migration effort significantly."),
  ("Do you know how Fabric will reach each source (cloud connector, on-premises gateway, or file drop)?",""),
  ("Have you identified spreadsheets that act as systems of record?",""),
  ("Do you know your data volumes and how often each source needs refreshing?",""),
 ]),
 ("Architecture & engineering","The decisions that are expensive to change later.",[
  ("Have you agreed a target design (for example lakehouse and/or warehouse, with raw, cleaned and business-ready layers)?",""),
  ("Are your pipelines and transformations documented, rather than living in one person's head?",""),
  ("Do you use version control and separate development, test and production workspaces?",""),
  ("Have you decided what happens to existing data pipelines (for example SSIS, Data Factory, Synapse, Dataflows): move, rebuild or retire?",""),
 ]),
 ("Governance & security","What keeps auditors, regulators and your board comfortable.",[
  ("Do you know where your sensitive data (personal, financial, commercial) sits?",""),
  ("Is access granted through roles or groups, not to individuals one by one?",""),
  ("Do you have agreed definitions for your key numbers (revenue, customer, active user)?","If two reports disagree today, they'll still disagree in Fabric."),
  ("Is there a rule for who can create workspaces and share content?",""),
 ]),
 ("People & skills","Platforms fail when nobody owns them after go-live.",[
  ("Is there someone in-house who will own the platform after go-live?",""),
  ("Have your report builders and engineers had hands-on Fabric training?",""),
  ("Have business users set aside time to test and sign off what's built?",""),
 ]),
 ("AI readiness","Data agents and Copilot are only as good as the data underneath.",[
  ("Is the data you'd want to ask questions of clean, modelled and described (clear table and column names)?",""),
  ("Have you listed two or three questions people ask repeatedly that an AI data agent could answer?",""),
  ("Do you have an AI policy that says what data may be used, and by whom?",""),
  ("Have you checked that your capacity and tenant settings allow Copilot and data agents?",""),
 ]),
]
assert sum(len(q) for _,_,q in S)==25
n=0; secs=''
for i,(t,sub,qs) in enumerate(S,1):
    rows=''
    for q,note in qs:
        n+=1
        rows+=f'<tr><td class="num">{n:02d}</td><td class="q">{html.escape(q)}{f"<div class=note>{html.escape(note)}</div>" if note else ""}</td><td class="box"></td><td class="box"></td><td class="box"></td></tr>'
    secs+=f'''<section class="sec"><div class="sh"><span class="sn">{i}</span><div><h2>{t}</h2><p>{sub}</p></div></div>
<table><thead><tr><th></th><th></th><th>Yes</th><th>Partly</th><th>No</th></tr></thead><tbody>{rows}</tbody></table>
<div class="sub">Section score: ______ / {len(qs)*2}</div></section>'''
fonts=''.join(f"@font-face{{font-family:'{f}';font-weight:{w};src:url('file://{NM}{d}/files/{d}-latin-{w}-normal.woff2')}}" for f,d,ws in [('SG','space-grotesk',[500,700]),('IN','inter',[400,500,600]),('JM','jetbrains-mono',[400,500])] for w in ws)
doc=f'''<!doctype html><html><head><meta charset=utf-8><style>{fonts}
@page{{size:A4;margin:0}}
*{{box-sizing:border-box}} body{{margin:0;font-family:IN;color:#3D3D52;font-size:10.5pt;line-height:1.45}}
.page{{width:210mm;height:297mm;overflow:hidden;padding:18mm 18mm 16mm;position:relative;page-break-after:always}}
.cover{{background:#07072E;color:#D4D4E6;display:flex;flex-direction:column}}
.cover .logo svg{{height:13mm;width:auto}}
.eyebrow{{font-family:JM;color:#D9C08A;font-size:10pt;margin-top:58mm}}
h1{{font-family:SG;font-weight:700;color:#fff;font-size:38pt;line-height:1.05;margin:6mm 0 8mm;letter-spacing:-.5pt}}
.cover .lede{{font-size:13pt;max-width:150mm;color:#D4D4E6}}
.how{{margin-top:auto;border-top:1px solid #2E2E5C;padding-top:8mm;display:grid;grid-template-columns:repeat(3,1fr);gap:8mm;font-size:10pt}}
.how b{{display:block;font-family:SG;color:#fff;font-size:12pt;margin-bottom:2mm}}
.head{{display:flex;justify-content:space-between;align-items:center;margin-bottom:8mm;font-family:JM;font-size:8.5pt;color:#5A5A6E}}
.head svg{{height:6mm;width:auto}}
.sec{{margin-bottom:7mm;break-inside:avoid}}
.sh{{display:flex;gap:4mm;align-items:flex-start;margin-bottom:3mm}}
.sn{{font-family:SG;font-weight:700;background:#1E4FE6;color:#fff;border-radius:2mm;width:8mm;height:8mm;display:flex;align-items:center;justify-content:center;font-size:12pt;flex:none}}
h2{{font-family:SG;font-weight:700;color:#07072E;font-size:15pt;margin:0}}
.sh p{{margin:.5mm 0 0;color:#5A5A6E;font-size:9.5pt}}
table{{width:100%;border-collapse:collapse}}
th{{font-family:JM;font-weight:500;font-size:8pt;color:#5A5A6E;text-align:center;padding-bottom:1.5mm;width:13mm}}
th:nth-child(1){{width:9mm}} th:nth-child(2){{width:auto}}
td{{border-top:1px solid #E3E6EC;padding:2.3mm 0;vertical-align:top}}
.num{{font-family:JM;color:#1E4FE6;font-size:9pt;padding-top:2.9mm}}
.q{{color:#07072E;padding-right:4mm}}
.note{{color:#5A5A6E;font-size:8.8pt;margin-top:1mm}}
.box{{text-align:center}} .box::before{{content:'';display:inline-block;width:4.2mm;height:4.2mm;border:1.3px solid #9AA3B5;border-radius:1mm;margin-top:.4mm}}
.sub{{text-align:right;font-family:JM;font-size:8.5pt;color:#5A5A6E;margin-top:1.5mm}}
.total{{background:#EEF1F6;border-radius:4mm;padding:5mm 7mm;margin:3mm 0 5mm;display:flex;justify-content:space-between;align-items:center}}
.total b{{font-family:SG;font-size:16pt;color:#07072E}}
.band{{border:1px solid #E3E6EC;border-radius:4mm;padding:4.5mm 6mm;margin-bottom:3mm;display:grid;grid-template-columns:30mm 1fr;gap:6mm}}
.band .r{{font-family:SG;font-weight:700;font-size:18pt;color:#07072E}}
.band h3{{font-family:SG;margin:0 0 1.5mm;color:#07072E;font-size:12.5pt}}
.band p{{margin:0}}
.cta{{background:#07072E;color:#D4D4E6;border-radius:4mm;padding:7mm;margin-top:5mm}}
.cta h3{{font-family:SG;color:#fff;font-size:17pt;margin:0 0 3mm}}
.cta ul{{margin:3mm 0 5mm;padding-left:5mm}} .cta li{{margin-bottom:1.5mm}}
.cta .c{{font-family:JM;color:#D9C08A;font-size:10pt}}
.foot{{position:absolute;bottom:9mm;left:18mm;right:18mm;font-size:7.5pt;color:#8A8A9A;display:flex;justify-content:space-between}}
</style></head><body>
<div class="page cover"><div class="logo">{logo_dark}</div>
<div class="eyebrow">~/ fabric-readiness-checklist</div>
<h1>Are you ready for<br>Microsoft Fabric?</h1>
<p class="lede">25 questions to answer before you migrate to Fabric or switch on AI data agents. Most teams finish it in 10–15 minutes.</p>
<div class="how"><div><b>1. Answer honestly</b>Tick Yes, Partly or No for each question. If you don't know, that's a No.</div>
<div><b>2. Score it</b>Yes = 2 points, Partly = 1, No = 0. Add up each section, then the total out of 50.</div>
<div><b>3. Read your result</b>The last page tells you what your score means and what to do next.</div></div></div>
<div class="page"><div class="head">{logo}<span>Fabric readiness checklist</span></div>{''.join(secs.split('</section>')[i]+'</section>' for i in range(2))}<div class="foot"><span>© Data Ninjas Consulting Ltd</span><span>dataninjas.co</span></div></div>
<div class="page"><div class="head">{logo}<span>Fabric readiness checklist</span></div>{''.join(secs.split('</section>')[i]+'</section>' for i in range(2,4))}<div class="foot"><span>© Data Ninjas Consulting Ltd</span><span>dataninjas.co</span></div></div>
<div class="page"><div class="head">{logo}<span>Fabric readiness checklist</span></div>{''.join(secs.split('</section>')[i]+'</section>' for i in range(4,6))}<div class="foot"><span>© Data Ninjas Consulting Ltd</span><span>dataninjas.co</span></div></div>
<div class="page"><div class="head">{logo}<span>Your score</span></div>
<h2 style="font-size:22pt">What your score means</h2>
<div class="total"><span>Your total</span><b>______ / 50</b></div>
<div class="band"><div class="r">40–50</div><div><h3>Ready to move</h3><p>Your foundations are solid. Focus on a phased migration plan, starting with the reports people use most, and pick your first AI data agent use case.</p></div></div>
<div class="band"><div class="r">25–39</div><div><h3>Ready with gaps</h3><p>You can start, but the gaps you've found will cost time and money if they're left until mid-migration. Close them first, usually in a few weeks.</p></div></div>
<div class="band"><div class="r">0–24</div><div><h3>Foundations first</h3><p>Moving now would mostly move your problems. Start with a data inventory, ownership and agreed definitions, then plan the platform.</p></div></div>
<p style="margin-top:6mm"><b style="color:#07072E">Look at your lowest section, not just the total.</b> A No on licensing or sensitive data matters more than a No on training, because it can block the whole project.</p>
<div class="cta"><h3>Want a second opinion?</h3>
<p>Our <b style="color:#fff">Fabric readiness assessment</b> does this properly in 5 days, for a fixed £5,000 (founding client price: £2,500). If you go ahead with the migration, we credit the fee back. You get:</p>
<ul><li>A review of your current Power BI and data estate</li><li>A right-sized capacity and cost estimate</li><li>A target design and phased migration plan</li><li>A shortlist of AI data agent use cases</li></ul>
<p>Or start with a free 30-minute call with a founder.</p>
<div class="c">dataninjas.co/contact · info@dataninjas.co</div></div>
<div class="foot"><span>© Data Ninjas Consulting Ltd · Registered in England and Wales No. 16876350</span><span>dataninjas.co</span></div></div>
</body></html>'''
pathlib.Path('checklist.html').write_text(doc)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=b.new_page()
    pg.goto('file:///home/claude/work/checklist/checklist.html'); pg.wait_for_timeout(500)
    pg.pdf(path='/home/claude/dataninjas-web/public/downloads/DataNinjas-Fabric-Readiness-Checklist.pdf',format='A4',print_background=True)
    b.close()
