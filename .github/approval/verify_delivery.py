"""Run in trusted job with pinned public key and current approval ID outside incoming bundle."""
import hashlib,io,sys,time,tarfile,json,re,subprocess
from pathlib import Path
def check(x):
 if not x:raise ValueError('전달 검증 실패')
def sha(b):return hashlib.sha256(b).hexdigest()
def verify(folder,pub,expected_id,expected_commit,expected_pin,now=None):
 t=time.time() if now is None else now
 raw=(folder/'receipt.json').read_bytes()
 subprocess.run(['openssl','dgst','-sha256','-verify',pub,'-signature',folder/'signature'],input=raw,check=True,stdout=subprocess.DEVNULL)
 r=json.loads(raw)
 check(r['mode']=='production' and r['repository']=='JovarisAudio/JovarisAudio-Website' and r['uid']==expected_id and r['commit']==expected_commit and r['approval']==expected_pin)
 check(r['issued']<=t<r['expires']<=r['issued']+86400 and r['revision']>0)
 m=(folder/'artifact.json').read_bytes();b=(folder/'pages.tar').read_bytes()
 check(sha(m)==r['artifact'] and sha(b)==r['archive'])
 doc=json.loads(m);check(doc['commit']==expected_commit)
 files={}
 with tarfile.open(fileobj=io.BytesIO(b),mode='r:') as tf:
    for f in tf:
        n=f.name.removeprefix('./')
        if f.isdir() and n in ('','.'):continue
        check(not set(n.split('/'))&{'','.','..'} and '\\' not in n)
        if f.isdir():continue
        check(f.isfile() and n not in files)
        files[n]=sha(tf.extractfile(f).read())
 check(files==doc['files'] and 'index.html' in files)
 return b
if __name__=='__main__':
 data=verify(Path(sys.argv[1]),Path(sys.argv[2]),*sys.argv[3:6])
 with Path(sys.argv[6]).open('xb') as f:f.write(data)
