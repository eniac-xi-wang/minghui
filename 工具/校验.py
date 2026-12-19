# SPDX-License-Identifier: MIT
"""Validate the archive, shot boundaries, cue sheets and instrumental recordings."""
import csv,hashlib,json,struct
from pathlib import Path
root=Path(__file__).resolve().parents[1]
def check(ok,detail):
    if not ok:
        raise ValueError(detail)
def rows(path):
    with path.open(encoding='utf-8-sig',newline='') as f:
        return list(csv.reader(f))[1:]
def main():
    listed=set()
    for line in (root/'SHA256SUMS').read_text(encoding='utf8').splitlines():
        sig,n=line.split('  ',1)
        p=(root/n).resolve()
        check(root in p.parents and p.is_file() and n not in listed,n)
        check(hashlib.sha256(p.read_bytes()).hexdigest()==sig,n)
        listed.add(n)
    content=root/'创作资料'
    paths=set()
    for r in rows(root/'资料清单.csv'):
        n,category,size,digest=r[:4]
        check(n in listed and n not in paths,n)
        p=root/n
        check(p.stat().st_size==int(size) and hashlib.sha256(p.read_bytes()).hexdigest()==digest,n)
        paths.add(n)
    check(paths==listed-{'资料清单.csv','.nojekyll'},'资料清单与目录不匹配')
    shots=rows(content/'镜头表.csv')
    frame=0
    for s in shots:
        check(frame==int(s[4]) and int(s[5])>0,s)
        frame+=int(s[5])
    check(len(shots)==101 and frame==15248,'镜头表')
    markers=[int(x[2]) for x in rows(content/'章节.csv')]
    check(len(markers)==13 and sorted(set(markers))==markers and markers[0]==0 and markers[-1]<frame,'章节')
    score=content/'乐谱'
    cues=rows(score/'终版配乐入出点.csv')
    check(len(cues)==13,'配乐表')
    for r in cues:
        key=r[0]
        check((root/'assets/ost'/(key+'.mp3')).stat().st_size>1000,key)
        mid=(score/'charts'/(key+'.mid')).read_bytes()
        check(mid[:4]==b'MThd' and struct.unpack('>I',mid[4:8])[0]==6 and mid[14:18]==b'MTrk',key)
        check(json.loads((score/'arrangements'/(key+'.json')).read_text(encoding='utf-8')),key)
    print(f'通过校验　{len(listed)} 个文件　{len(paths)} 项资料　{len(shots)} 段　{frame} 帧　{len(cues)} 段配乐')
if __name__=='__main__':
    main()
