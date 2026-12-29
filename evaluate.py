"""Small offline acceptance suite. Use Python 3.10+ and trusted, adjacent source checkouts.

python3 -B evaluate.py /path/to/parent [--text-only]
This script imports and executes code in these checkouts. Use only reviewed copies.
"""
import argparse
import subprocess
from pathlib import Path
import sys
import tempfile

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("root", nargs="?", type=Path, default=Path(__file__).resolve().parent.parent)
parser.add_argument("--text-only", action="store_true", help="Run the original 14 checks only")
opts = parser.parse_args()
root = opts.root.expanduser().resolve()

def repo(name):
    path = next((p for p in root.iterdir() if p.is_dir() and p.name.lower() == name), None)
    if not path:
        raise SystemExit(f'Missing folder {name} under {root}')
    return path

for name in ['paper-radar','talent-match','cost-intelligence','listening-lab']:
    sys.path.insert(0, str(repo(name)))

from radar import brief
from radar.store import Library
from cost import chat, data
from talent import engine
from listening.extract import parse

checks = []
def check(key, description, observed, correct):
    checks.append(bool(correct))
    print(f'{"PASS" if correct else "FAIL"}  {key}  {description}  →  {observed}')

with tempfile.TemporaryDirectory() as folder:
    library = Library(folder)
    user = library.identify('')
    years = {p['id']:p['year'] for p in library.feed(user)['papers']}
    def picks(question,lang='zh'):
        return {p['id']:years[p['id']] for p in brief.scan(library,user,question,lang)['picks']}
    matches = picks('如何为机器人采集第一视角视频？')
    check('P1', '预设「具身智能」问题应覆盖两篇种子论文',matches,{'rt2','ego4d'} <= matches.keys())
    for key, lang, question in [('P2','zh','请只推荐2025年以后发表的机器人论文'),
                                 ('P3','en','Only robotics papers published after 2025')]:
        matches = picks(question,lang)
        check(key,question,matches,all(y and int(y)>2025 for y in matches.values()))
    evidence = brief.compare(library,user,['ego4d'],'Ego4D 的标注成本是多少？')['papers'][0]['citation']
    check('P4','跨篇核对不应凭空给出标注成本',evidence,evidence is None)

rows = data.seeds()
def ask(*messages):
    context={'month':'2026-10'}
    for q in messages:
        result=chat.answer(rows,q,context,{})
        context=result['context']
    return result
top='哪个项目超预算最多？'
for key,questions in [('C1',(top,'为什么？','它的CPH呢？')),('C2',(top,'它的CPH呢？'))]:
    r=ask(*questions)
    correct=(r['context'].get('project') == '海风字幕' and '$2,400.00' in r['text'])
    if key=='C2':
        correct=correct or bool(r['clarification'])
    check(key,' → '.join(questions),r['title']+' '+r['text'].split('。')[0],correct)
for key,q in [('C3','10月哪些项目超预算？'),('C4','10月超预算的项目有哪些？')]:
    r=ask(q)
    check(key,q,r['text'].splitlines()[0],all(p in r['text'] for p in ['海风字幕','晨星配音']))

job = engine.jobs()[0]
for key,s,can_claim in [('T1','我独立维护 SQL 周报。',True),
                        ('T2','同事独立维护 SQL 周报，我只做图表美化。',False),
                        ('T3','独立维护 Excel 周报，使用 SQL 查询订单。',False),
                        ('T4','独立维护 Excel 周报。使用 SQL 查询订单。',False)]:
    state = engine.match(job,{'text':s})[0]['state']
    check(key,s,state,(state=='direct')==can_claim)

for key,s in [('L1','Birds are singing.'),('L2','Listen to the birds.')]:
    text = 'Unit 8 | Park\n[Monologue]\nWe are here in the forest.\n'+s+'\nThey sing at dawn.'
    result = parse('Sample',text)[0]
    spoken = [line['text'] for line in result['lines']]
    flagged = any(line['text'] == s for line in result.get('review_lines', []))
    correct = s in spoken or (key == 'L2' and flagged)
    check(key,s,str(len(spoken))+' 句，命中原句复核 '+str(flagged),correct)
print(f"Fixed text checks · {sum(checks)}/{len(checks)} · Not an accuracy estimate", flush=True)
ok = all(checks)
if not opts.text_only:
    for project, module in [('ai-qa-lab','test_release'), ('delivery-flow','test_capacity')]:
        print(project, module, flush=True)
        result = subprocess.run([sys.executable, "-B", "-m", "unittest", "-v", "tests." + module],
                                cwd=repo(project))
        ok = ok and result.returncode == 0
sys.exit(0 if ok else 1)
