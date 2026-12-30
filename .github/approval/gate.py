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
 check(git('rev-parse','HEAD^')=='83d75d04a1e97e001fec3fd9ed0cf522f3e25812')
 check(set(git('diff','--name-only','HEAD^','HEAD').splitlines())=={'.github/approval/gate.py','.github/workflows/deploy.yml'})
 source=git('rev-parse','HEAD~2')
 check(a['approved_commit']==source and a['base_commit']==git('rev-parse','HEAD~3'))
 check(a['repository']=='JovarisAudio/JovarisAudio-Website' and a['ref']=='refs/heads/main')
 check(set(git('diff','--name-only','HEAD~3','HEAD~2').splitlines())=={c['path'] for c in a['changes']})
 for c in a['changes']:check(sha(Path(c['path']).read_bytes())==c['sha256'])
 allowed={'.github/workflows/deploy.yml'}|{'.github/approval/'+x for x in ('publisher.pub','gate.py','verify_delivery.py','expected','bundle/pages.tar','bundle/receipt.json','bundle/signature','bundle/artifact.json','bundle/homepage.json')}
 check(set(git('diff','--name-only','HEAD~2','HEAD').splitlines())<=allowed)
 r=json.loads((folder/'receipt.json').read_bytes())
 check(r['revision']==a['approval_revision'] and r['artifact']==a['artifact_manifest_sha256'] and r['archive']==a['archive_sha256'])
 data=verify(folder,pub,(base/'expected').read_text().strip(),source,sha(spec.read_bytes()))
 # Transport only. Never rebuild or rewrite signed source files.
 import io,tarfile
 dest=Path('pages-transport')
 dest.mkdir()
 out=dest/'artifact.tar'
 with tarfile.open(fileobj=io.BytesIO(data),mode='r:') as src,tarfile.open(out,'x:',format=tarfile.GNU_FORMAT) as target:
    dirs=set()
    for entry in src:
        check(entry.isfile())
        for d in reversed(Path(entry.name).parents):
            if d not in dirs:
                dirs.add(d)
                info=tarfile.TarInfo('.' if str(d)=='.' else './'+str(d))
                info.type=tarfile.DIRTYPE;info.mode=0o755;info.mtime=int(r['issued'])
                target.addfile(info)
        f=src.extractfile(entry)
        info=tarfile.TarInfo('./'+entry.name);info.size=entry.size;info.mtime=int(r['issued'])
        target.addfile(info,f)
 files={}
 with tarfile.open(out,'r:') as tf:
    for e in tf:
        if e.isdir():continue
        check(e.isfile() and e.name.startswith('./') and e.name[2:] not in files)
        files[e.name[2:]]=sha(tf.extractfile(e).read())
 check(files==json.loads((folder/'artifact.json').read_bytes())['files'])
 print('Verified Pages files',len(files),'transport SHA256',sha(out.read_bytes()))
 with open(os.environ['GITHUB_OUTPUT'],'a') as f:print('expiry='+str(int(r['expires'])),file=f)
if __name__=='__main__':gate()
