#!/usr/bin/env python3
"""
Extract roadmap topics and full Q&A source material directly from:
  - docs/topics.txt
  - docs/doc-1.docx (Q1..Q70, Groups 1..10)
  - docs/doc-2.docx (Q71..Q104, Groups 11..13 + Machine Coding & DSA lists)
  - docs/doc-3.docx (Q105..Q127, Groups 14..17)

Usage examples:
  python3 extract_docx_questions.py --list
  python3 extract_docx_questions.py --topics 05
  python3 extract_docx_questions.py --questions Q105..Q127
  python3 extract_docx_questions.py --questions Q21..Q30
  python3 extract_docx_questions.py --docx-group 11
  python3 extract_docx_questions.py --extra 12
"""

import argparse
import os
import re
import sys
import xml.etree.ElementTree as ET
import zipfile

NS = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}
DOCX_FILES = ["docs/doc-1.docx", "docs/doc-2.docx", "docs/doc-3.docx"]
TOPICS_FILE = "docs/topics.txt"


def read_docx_paragraphs(path: str) -> list[str]:
    if not os.path.exists(path):
        print(f"Error: Missing file {path}", file=sys.stderr)
        sys.exit(1)
    with zipfile.ZipFile(path) as zf:
        root = ET.fromstring(zf.read("word/document.xml"))
    out = []
    for p in root.findall(".//w:p", NS):
        txt = "".join(t.text or "" for t in p.findall(".//w:t", NS)).strip()
        if txt:
            out.append(txt)
    return out


def parse_all_questions():
    questions: dict[int, dict] = {}
    groups: list[dict] = []

    for fname in DOCX_FILES:
        paras = read_docx_paragraphs(fname)
        current_group = None
        current_q = None
        current_q_num = None

        for line in paras:
            gm = re.match(r"^Group\s+(\d+)\s*[—–-]\s*(.+)$", line)
            if gm:
                if current_q_num is not None:
                    questions[current_q_num]["body"].append("")
                    current_q_num = None
                gnum = int(gm.group(1))
                current_group = {"num": gnum, "title": line, "file": fname, "q_nums": []}
                groups.append(current_group)
                continue

            qm = re.match(r"^Q(\d+)\.\s*(.+)$", line)
            if qm:
                current_q_num = int(qm.group(1))
                questions[current_q_num] = {
                    "num": current_q_num,
                    "heading": line,
                    "group": current_group["title"] if current_group else "Unknown",
                    "file": fname,
                    "body": [],
                }
                if current_group is not None:
                    current_group["q_nums"].append(current_q_num)
                continue

            # Stop collecting into a Q block if a new section header (A., B., C., D.) starts
            if re.match(r"^[A-D]\.\s+", line) and current_q_num is not None:
                current_q_num = None
                continue

            if current_q_num is not None:
                questions[current_q_num]["body"].append(line)

    return groups, questions


def print_summary():
    groups, questions = parse_all_questions()
    print("=== DOCX GROUPS SUMMARY ===")
    for g in groups:
        qs = g["q_nums"]
        qrange = f"Q{min(qs)}..Q{max(qs)} ({len(qs)} Qs)" if qs else "Unnumbered problems/exercises"
        print(f"  [{g['file']}] {g['title']}  -->  {qrange}")
    print(f"\nTotal numbered questions parsed: {len(questions)} (Q1..Q{max(questions)})")


def print_topics_group(group_num: str):
    if not os.path.exists(TOPICS_FILE):
        print(f"Error: Missing {TOPICS_FILE}", file=sys.stderr)
        sys.exit(1)
    target = f"GROUP {group_num.zfill(2)}:"
    capture = False
    with open(TOPICS_FILE, encoding="utf-8") as f:
        for line in f:
            stripped = line.rstrip()
            if stripped.startswith(target):
                capture = True
            elif capture and stripped.startswith("GROUP "):
                break
            if capture:
                print(stripped)


def print_questions_range(spec: str):
    _, questions = parse_all_questions()
    m = re.match(r"^Q?(\d+)\.\.Q?(\d+)$", spec.strip(), re.I)
    if m:
        start, end = int(m.group(1)), int(m.group(2))
        nums = list(range(start, end + 1))
    else:
        nums = [int(x.strip().lstrip("Qq")) for x in spec.split(",") if x.strip()]

    for n in nums:
        item = questions.get(n)
        if not item:
            print(f"[MISSING Q{n}]")
            continue
        print(f"\n{'=' * 72}")
        print(f"{item['heading']}   [{item['file']} | {item['group']}]")
        print("-" * 72)
        for line in item["body"]:
            if line:
                print(line)


def print_docx_group(group_num: int):
    groups, questions = parse_all_questions()
    matched = [g for g in groups if g["num"] == group_num]
    if not matched:
        print(f"Group {group_num} not found in docx files.")
        sys.exit(1)
    for g in matched:
        print(f"\n### {g['title']} ({g['file']}) ###")
        for qn in g["q_nums"]:
            item = questions[qn]
            print(f"\n{'-' * 60}\n{item['heading']}\n")
            for b in item["body"]:
                if b:
                    print(b)


def print_extra_section(group_num: int):
    fname = "docs/doc-2.docx"
    paras = read_docx_paragraphs(fname)
    target = f"Group {group_num} "
    capture = False
    for line in paras:
        if line.startswith(target):
            capture = True
        elif capture and re.match(r"^Group\s+\d+\s*[—–-]", line):
            break
        if capture:
            print(line)


def main():
    parser = argparse.ArgumentParser(description="Extract DroidHub roadmap topics & docx Q&As")
    parser.add_argument("--list", action="store_true", help="List all docx groups and question ranges")
    parser.add_argument("--topics", type=str, help="Print topics.txt sections for GROUP number (e.g. 05)")
    parser.add_argument("--questions", type=str, help="Print Q&As by range (e.g. Q1..Q8 or Q21,Q25)")
    parser.add_argument("--docx-group", type=int, help="Print all Q&As in a specific docx Group number (1..17)")
    parser.add_argument("--extra", type=int, help="Print full docx Group including unnumbered lists (12 or 13)")
    args = parser.parse_args()

    if args.list:
        print_summary()
    elif args.topics:
        print_topics_group(args.topics)
    elif args.questions:
        print_questions_range(args.questions)
    elif args.docx_group is not None:
        print_docx_group(args.docx_group)
    elif args.extra is not None:
        print_extra_section(args.extra)
    else:
        parser.print_help()


if __name__ == "__main__":
    main()
