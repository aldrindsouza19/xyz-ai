#!/usr/bin/env python3
"""
Consistency linter for the Small Software Company document set.

Scans every document listed in canonical-facts.yaml for stale values that were
superseded by a decision, and reports them with file:line so they can be fixed.

Designed to minimise FALSE POSITIVES. A stale value is legitimate when it is:
  - explicitly marked superseded ("SUPERSEDED", "retained for the record", ...)
  - struck through (~~...~~)
  - inside a correction table in a blockquote
  - attributed to a competitor (Base44/Lovable/Replit pricing, etc.)
  - inside a fenced code block
Those contexts are skipped. Everything else is reported.

Usage:
    python3 tools/check_consistency.py                 # report
    python3 tools/check_consistency.py --strict        # exit 1 on any hit (CI)
    python3 tools/check_consistency.py --fact price.first_tool
    python3 tools/check_consistency.py --unresolved    # only show UNRESOLVED/BLOCKING facts

Exit codes: 0 = clean (or non-strict), 1 = hits found in --strict, 2 = config error.
"""

from __future__ import annotations

import argparse
import re
import sys
from dataclasses import dataclass, field
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FACTS_FILE = ROOT / "canonical-facts.yaml"

# ANSI
RED, YEL, GRN, DIM, BOLD, OFF = "\033[31m", "\033[33m", "\033[32m", "\033[2m", "\033[1m", "\033[0m"


@dataclass
class Fact:
    id: str
    value: str = ""
    note: str = ""
    stale: list[str] = field(default_factory=list)
    propagates_to: list[str] = field(default_factory=list)
    depends_on: list[str] = field(default_factory=list)

    @property
    def unresolved(self) -> bool:
        blob = f"{self.value} {self.note}".upper()
        return "UNRESOLVED" in blob or "BLOCKING" in blob or "OPEN DECISION" in blob


@dataclass
class Hit:
    doc: str
    line_no: int
    fact_id: str
    pattern: str
    text: str


def load_facts(path: Path) -> tuple[list[str], list[str], list[str], list[Fact]]:
    """Minimal YAML reader for this file's known shape. Avoids a PyYAML dependency."""
    if not path.exists():
        print(f"{RED}error:{OFF} {path} not found", file=sys.stderr)
        sys.exit(2)

    markers: list[str] = []
    documents: list[str] = []
    meta: list[str] = []
    facts: list[Fact] = []

    section = None          # 'markers' | 'documents' | 'facts'
    sub = None              # within a fact: 'stale' | 'propagates_to' | 'depends_on'
    cur: Fact | None = None
    block_key: str | None = None   # multiline '>' scalar target
    block_indent = 0

    def unquote(s: str) -> str:
        s = s.strip()
        if len(s) >= 2 and s[0] == s[-1] and s[0] in "'\"":
            return s[1:-1]
        return s

    def inline_list(s: str) -> list[str]:
        s = s.strip()
        if s.startswith("[") and s.endswith("]"):
            body = s[1:-1].strip()
            if not body:
                return []
            return [unquote(p) for p in re.split(r",\s*(?=(?:[^']*'[^']*')*[^']*$)", body)]
        return []

    lines = path.read_text(encoding="utf-8").splitlines()
    for raw in lines:
        if not raw.strip() or raw.lstrip().startswith("#"):
            continue
        indent = len(raw) - len(raw.lstrip())
        line = raw.rstrip()
        stripped = line.strip()

        # continuation of a folded block scalar
        if block_key and cur and indent > block_indent and not stripped.startswith("- "):
            setattr(cur, block_key, (getattr(cur, block_key) + " " + stripped).strip())
            continue
        block_key = None

        if stripped.startswith("exemption_markers:"):
            section, sub = "markers", None
            continue
        if stripped.startswith("documents:"):
            section, sub = "documents", None
            continue
        if stripped.startswith("meta_documents:"):
            section, sub = "meta", None
            continue
        if stripped.startswith("facts:"):
            section, sub = "facts", None
            continue
        if section is None or re.match(r"^(version|updated):", stripped):
            continue

        if section == "markers" and stripped.startswith("- "):
            markers.append(unquote(stripped[2:]))
            continue
        if section == "documents" and stripped.startswith("- "):
            documents.append(unquote(stripped[2:]))
            continue
        if section == "meta" and stripped.startswith("- "):
            meta.append(unquote(stripped[2:]))
            continue

        if section == "facts":
            if stripped.startswith("- id:"):
                cur = Fact(id=unquote(stripped.split("id:", 1)[1]))
                facts.append(cur)
                sub = None
                continue
            if cur is None:
                continue
            if sub and stripped.startswith("- "):
                getattr(cur, sub).append(unquote(stripped[2:]))
                continue
            sub = None
            m = re.match(r"^(value|note|stale|propagates_to|depends_on):\s*(.*)$", stripped)
            if not m:
                continue
            key, val = m.group(1), m.group(2)
            if key in ("stale", "propagates_to", "depends_on"):
                items = inline_list(val)
                if items or val.strip() in ("[]", ""):
                    setattr(cur, key, items)
                    if not val.strip():
                        sub = key
                else:
                    sub = key
            else:
                if val.strip() in (">", "|", ">-", "|-"):
                    setattr(cur, key, "")
                    block_key, block_indent = key, indent
                else:
                    setattr(cur, key, unquote(val))
    return markers, documents, meta, facts


def scan(doc_path: Path, facts: list[Fact], markers: list[str]) -> list[Hit]:
    hits: list[Hit] = []
    seen: set[tuple[str, int, str]] = set()
    if not doc_path.exists():
        return hits
    in_fence = False
    lowered_markers = [m.lower() for m in markers]

    for i, line in enumerate(doc_path.read_text(encoding="utf-8").splitlines(), start=1):
        if line.lstrip().startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        low = line.lower()
        # Supersession-class markers exempt the whole line; competitor names only
        # exempt matches NEAR the name (span-scoped) so corrections about
        # competitors remain lintable.
        SPAN_MARKERS = {"base44", "lovable", "replit", "competitor"}
        line_markers = [m for m in lowered_markers if m in low]
        if any(m not in SPAN_MARKERS for m in line_markers):
            continue
        span_positions = [low.find(m) for m in line_markers if m in SPAN_MARKERS]
        for f in facts:
            for pat in f.stale:
                if not pat:
                    continue
                try:
                    m_ = re.search(pat, line, flags=re.IGNORECASE)
                    if m_ and span_positions and any(abs(m_.start() - sp) <= 60 for sp in span_positions):
                        continue          # stale value is ABOUT the competitor mention
                    if m_:
                        key = (doc_path.name, i, f.id)
                        if key in seen:
                            break          # one hit per (doc, line, fact)
                        seen.add(key)
                        hits.append(Hit(doc_path.name, i, f.id, pat, line.strip()[:150]))
                        break
                except re.error:
                    print(f"{YEL}warn:{OFF} bad regex in {f.id}: {pat}", file=sys.stderr)
    return hits


def main() -> int:
    ap = argparse.ArgumentParser(description="Consistency linter for the document set.")
    ap.add_argument("--strict", action="store_true", help="exit 1 if any stale value is found")
    ap.add_argument("--fact", help="check a single fact id")
    ap.add_argument("--unresolved", action="store_true", help="list only UNRESOLVED/BLOCKING facts")
    ap.add_argument("--all", action="store_true",
                    help="also scan meta documents (review/log docs that quote stale values by design)")
    args = ap.parse_args()

    markers, documents, meta_docs, facts = load_facts(FACTS_FILE)
    if args.all:
        documents = documents + meta_docs
    if not facts:
        print(f"{RED}error:{OFF} no facts parsed from {FACTS_FILE}", file=sys.stderr)
        return 2

    # Self-check: flag stale patterns that are structurally unable to match
    # (double-escaped '\\$' becomes literal backslash + anchor; '$' mid-pattern).
    for f in facts:
        for pat in f.stale:
            if "\\\\$" in pat or re.search(r"\$(?!$)[^)\]]", pat.replace("\\$", "")):
                print(f"{YEL}warn:{OFF} fact '{f.id}' has a stale pattern that likely cannot match: {pat!r}", file=sys.stderr)
    # Registry self-consistency: a fact's own VALUE must not contain another fact's stale value
    for f in facts:
        for g in facts:
            if f.id == g.id:
                continue
            for pat in g.stale:
                try:
                    if pat and re.search(pat, f.value or "", flags=re.IGNORECASE):
                        print(f"{YEL}warn:{OFF} registry self-contradiction: fact '{f.id}' value matches stale pattern of '{g.id}': {pat!r}", file=sys.stderr)
                except re.error:
                    pass

    if args.unresolved:
        blocked = [f for f in facts if f.unresolved]
        print(f"\n{BOLD}UNRESOLVED / BLOCKING FACTS ({len(blocked)}){OFF}\n")
        for f in blocked:
            print(f"  {RED}●{OFF} {BOLD}{f.id}{OFF}")
            print(f"      value: {f.value}")
            if f.note:
                print(f"      {DIM}{f.note.strip()[:400]}{OFF}")
            print()
        return 0

    selected = [f for f in facts if f.id == args.fact] if args.fact else facts
    if args.fact and not selected:
        print(f"{RED}error:{OFF} no fact with id '{args.fact}'", file=sys.stderr)
        return 2

    all_hits: list[Hit] = []
    for doc in documents:
        all_hits.extend(scan(ROOT / doc, selected, markers))

    print(f"\n{BOLD}Consistency check{OFF}  ·  {len(facts)} facts  ·  {len(documents)} documents"
          f"{'' if args.all else DIM + '  (' + str(len(meta_docs)) + ' meta docs skipped; --all to include)' + OFF}\n")

    if all_hits:
        by_doc: dict[str, list[Hit]] = {}
        for h in all_hits:
            by_doc.setdefault(h.doc, []).append(h)
        for doc, hs in sorted(by_doc.items()):
            print(f"{BOLD}{doc}{OFF}")
            for h in sorted(hs, key=lambda x: x.line_no):
                print(f"  {RED}stale{OFF} {doc}:{h.line_no}  {DIM}[{h.fact_id}]{OFF}")
                print(f"        {h.text}")
            print()
        print(f"{RED}{len(all_hits)} stale value(s) found.{OFF} "
              f"Fix them, or add an exemption marker if the reference is deliberate.\n")
    else:
        print(f"{GRN}✓ No stale values found.{OFF}\n")

    unresolved = [f for f in facts if f.unresolved]
    if unresolved:
        print(f"{YEL}{len(unresolved)} fact(s) are UNRESOLVED or BLOCKING "
              f"— these are open decisions, not lint errors:{OFF}")
        for f in unresolved:
            print(f"  {YEL}●{OFF} {f.id}: {f.value[:90]}")
        print(f"\n  {DIM}Run with --unresolved for detail.{OFF}\n")

    if args.strict and all_hits:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
