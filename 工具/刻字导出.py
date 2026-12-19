# SPDX-License-Identifier: MIT
"""Export the original stroke coordinates as transparent SVG, using the standard library."""
import argparse
from pathlib import Path
import json
from xml.etree import ElementTree as ET
HERE=Path(__file__).resolve().parents[1]
def draw(word, strokes, right=False):
    if not word or len(word)>128:
        raise ValueError("请输入 1 至 128 个字")
    missing=sorted(set(word)-strokes.keys())
    if missing:
        raise ValueError("字表中没有 "+''.join(missing))
    root=ET.Element("svg", xmlns="http://www.w3.org/2000/svg",viewBox=f"0 0 {12*len(word)} 17",width=str(120*len(word)),height="170")
    ET.SubElement(root,"title").text=word
    for i,ch in enumerate(reversed(word) if right else word):
        group=ET.SubElement(root,"g",{"transform":f"translate({1+12*i} 1)","fill":"none","stroke":"#C7A57A","stroke-width":"0.68","stroke-linejoin":"round","stroke-linecap":"round"})
        for line in strokes[ch]:
            seq=list(map(float,line.split()))
            if len(seq)%2 or len(seq)<4:
                raise ValueError("笔画格式错误 "+ch)
            points=' '.join(f'{x:g},{y:g}' for x,y in zip(seq[::2],seq[1::2]))
            ET.SubElement(group,"polyline",points=points)
    return ET.tostring(root,encoding="utf-8",xml_declaration=True)
def main():
    parser=argparse.ArgumentParser(description="导出《明晦》器物刻字的基础笔形")
    parser.add_argument("word",nargs="?")
    parser.add_argument("-o","--output",type=Path)
    parser.add_argument("--rtl",action="store_true",help="横排从右向左读")
    parser.add_argument("--list",action="store_true",help="列出字表")
    args=parser.parse_args()
    table=json.loads((HERE/'创作资料/刻字/笔画.json').read_text(encoding='utf-8'))
    if args.list:
        print(''.join(table))
        return
    if not args.output or args.output.suffix.lower()!='.svg':
        parser.error("请用 -o 指定新的 SVG 文件")
    try:
        data=draw(args.word,table,args.rtl)
        with args.output.open("xb") as f:
            f.write(data)
    except (OSError,ValueError) as exc:
        parser.error(str(exc))
if __name__=="__main__":
    main()
