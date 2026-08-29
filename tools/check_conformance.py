#!/usr/bin/env python3
"""Conformance checker — the guard against stale ideas hallucinating back into the plan.

The consistency linter catches stale VALUES. This catches stale IDEAS:
  1. every non-archive document declares which plan version it was written against
  2. no canonical document contradicts the current plan
  3. retired ideas appear only in records, never in canonical documents

Usage:  python3 tools/check_conformance.py [--strict]
"""
import re, sys, glob, os

PLAN = "v6.0"
CANONICAL = {'MASTER-PLAN.md', 'INVESTOR-MEMO.md', 'DESIGN-BRIEF.md',
             'design-gaps.md', 'study-plan.md', 'competitors/landscape.md',
             'product/tech-requirements.md', 'product/product-requirements.md',
             'product/interview-guide.md',
             'research/2026-08-11-agentic-patterns-validation.md',
             'research/2026-08-11-ai-native-services-strategy-gaps.md'}
RECORDS   = {'README.md', 'CLAUDE.md', 'CHANGELOG.md', 'DECISION-LOG.md',
             'OPEN-DECISIONS.md', 'FEEDBACK-LOG.md'}
MARKERS   = ['✅', '⚠️', '📄', '🗄️']

# Ideas retired by a plan change. Legitimate inside RECORDS (they document the retirement)
# and inside any line carrying an exemption marker.
RETIRED = {
    'tools-era $29 product'      : r'\$29\b|\$19 additional|20 changes/tool',
    'Workshop tier'              : r'Workshop tier',
    'D90AR / living tools'       : r'D90AR|living tools',
    'fleet patching as a moat'   : r'fix every customer in one push|O\(classes\) moat|codebase per user',
    'real estate as a vertical'  : r'real[- ]estate brokerages? (is|as) (a )?vertical',
    'franchises as vertical #1'  : r'[Ff]ranchises first',
    'messaging-first interface'  : r'text, voice note, or photo|message the way they already message',
    'no-price stance'            : r"we will not publish (a )?price|numbers we haven't charged",
}
EXEMPT = ['SUPERSEDED', 'superseded', 'retired', 'Retired', 'RETIRED', 'was:', 'v5.0', 'v4.1',
          'historical', 'Historical', 'no longer', 'dropped', 'Dropped', 'stale', 'Stale',
          'do not', 'Do not', 'must not', 'never', 'Never', '| **Out**', 'previously']

def docs():
    for f in sorted(set(glob.glob('*.md') + glob.glob('*/*.md'))):
        if f.startswith('archive/'):
            continue
        yield f

def main():
    strict = '--strict' in sys.argv
    problems = 0
    print(f"\033[1mConformance check\033[0m  ·  plan {PLAN}\n")

    print("\033[1mHeaders\033[0m")
    for f in docs():
        head = open(f).read()[:1500]
        if any(m in head for m in MARKERS):
            continue
        if f in RECORDS:
            continue
        print(f"  \033[31mno version marker\033[0m  {f}")
        problems += 1

    print("\n\033[1mRetired ideas in canonical documents\033[0m")
    hits = 0
    for f in docs():
        if f not in CANONICAL:
            continue
        for n, line in enumerate(open(f).read().split('\n'), 1):
            if any(e in line for e in EXEMPT):
                continue
            for name, pat in RETIRED.items():
                if re.search(pat, line):
                    print(f"  \033[31m{name}\033[0m  {f}:{n}")
                    print(f"      {line.strip()[:110]}")
                    hits += 1; problems += 1
    if not hits:
        print("  \033[32mclean\033[0m")

    print()
    if problems:
        print(f"\033[31m{problems} conformance problem(s).\033[0m Fix, or add an exemption marker if the reference is deliberate.")
    else:
        print("\033[32m✓ All documents declare a plan version; no canonical document carries a retired idea.\033[0m")
    sys.exit(1 if (problems and strict) else 0)

if __name__ == '__main__':
    main()
