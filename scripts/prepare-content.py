import json, re
from pathlib import Path

text = Path('portfolio_text.txt').read_text(encoding='utf-8')
def section(start, end): return text.split(start,1)[1].split(end,1)[0].strip()
def field(block, label):
    match = re.search(r'^'+re.escape(label)+r': (.+)$', block, re.M)
    return match.group(1) if match else ''
assets = [['Election.jpeg','Election2.jpeg'],['mobile-sales.png'],['educa.png'],['travello1.jpeg','travello2.jpeg','travello3.jpeg'],['gush.jpg']]
projects = []
for i,b in enumerate(re.split(r'\n(?=\d\. )', section('MY PROJECTS','CERTIFICATIONS & ACHIEVEMENTS'))[1:]):
    lines = b.splitlines()
    title = re.sub(r'^\d\. | \[Featured\]', '', lines[0])
    projects.append(dict(id=i+1, title=title, description=lines[1], category=field(b,'Category').split(' | ')[0], year=field(b,'Category').split('Year: ')[-1], about=b.split('About This Project\n',1)[1].split('\nTech Stack:',1)[0].strip(), tags=field(b,'Tags').split(', '), stack=field(b,'Tech Stack').split(', '), code=field(b,'Code'), live=field(b,'Live Demo'), images=assets[i]))
certificates=[]
cert_assets=['ai.png','jobfair.jpg','sports.jpg','kaggle.jpg','cert.jpg']
for i,b in enumerate(re.split(r'\n(?=\d\. )', section('CERTIFICATIONS & ACHIEVEMENTS','Shared certificate detail text'))[1:]):
    certificates.append(dict(id=i+1,title=re.sub(r'^\d\. ','',b.splitlines()[0]),issuer=field(b,'Issued by').split(' | ')[0],year=field(b,'Issued by').split('Completed: ')[-1],about=b.split('About This Certificate\n',1)[1].split('\nWhat I Learned',1)[0],skills=re.findall(r'^- (.+)$',b,re.M),topics=field(b,'Related Topics').split(', '),image=cert_assets[i]))
activities=[]
for b in re.split(r'\n(?=\d\d\. )', section('ACTIVITIES & LEADERSHIP','MY PROJECTS'))[1:]:
    lines=b.splitlines()
    activities.append(dict(title=re.sub(r'^\d\d\. ','',lines[0]),organization=lines[1].split(' | ')[0],period=lines[1].split(' | ')[-1],description=lines[2],highlights=re.findall(r'^- (.+)$',b,re.M)))
data=dict(about=section('ABOUT ME','EDUCATION'),projects=projects,certificates=certificates,activities=activities)
Path('src').mkdir(exist_ok=True)
Path('src/content.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
print(f'Prepared {len(projects)} projects, {len(certificates)} certificates, {len(activities)} activities.')
