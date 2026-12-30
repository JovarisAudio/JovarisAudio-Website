import hashlib,json,os,sys,subprocess
from pathlib import Path
base=Path(__file__).resolve().parent
sys.path.insert(0,str(base))
from verify_delivery import verify,check,sha
def git(*args):
 return subprocess.check_output(['git',*args],text=True).strip()
def gate():
 pub=base/'publisher.pub'
 check(sha(pub.read_bytes())=='9a9061e70347caa1467cb5ed3656352f1bb32f08626f5fed5ce69b6d34dde427')
 folder=base/'bundle'
 spec=folder/'homepage.json'
 a=json.loads(spec.read_bytes())
 source=git('rev-parse','HEAD^')
 check(a['approved_commit']==source and a['base_commit']==git('rev-parse','HEAD^^'))
 check(a['repository']=='JovarisAudio/JovarisAudio-Website' and a['ref']=='refs/heads/main')
 check(set(git('diff','--name-only','HEAD^^','HEAD^').splitlines())=={c['path'] for c in a['changes']})
 for c in a['changes']:check(sha(Path(c['path']).read_bytes())==c['sha256'])
 allowed={'.github/workflows/deploy.yml'}|{'.github/approval/'+x for x in ('publisher.pub','gate.py','verify_delivery.py','expected','bundle/pages.tar','bundle/receipt.json','bundle/signature','bundle/artifact.json','bundle/homepage.json')}
 check(set(git('diff','--name-only','HEAD^','HEAD').splitlines())<=allowed)
 r=json.loads((folder/'receipt.json').read_bytes())
 check(r['revision']==a['approval_revision'] and r['artifact']==a['artifact_manifest_sha256'] and r['archive']==a['archive_sha256'])
 data=verify(folder,pub,(base/'expected').read_text().strip(),source,sha(spec.read_bytes()))
 Path('verified').mkdir()
 with Path('verified/artifact.tar').open('xb') as f:f.write(data)
 with open(os.environ['GITHUB_OUTPUT'],'a') as f:print('expiry='+str(int(r['expires'])),file=f)
if __name__=='__main__':gate()
