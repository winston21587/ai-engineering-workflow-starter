---
name: impeccable
description: Use to audit and refine an existing UI for visual polish, alignment, spacing hierarchy, consistency, and edge-case craft.
---

# Skill: Impeccable (UI Polish & Refinement Audit)

## When to Trigger
* After initial UI scaffolding is complete, when a UI looks "AI-generated" or cluttered, or after receiving visual screenshot annotations from the user.

## Audit & Refinement Checklist
1. **Hierarchy & Scannability:** Verify one clear primary action per viewport; reduce competing borders, badges, and drop shadows.
2. **Spacing & Alignment Discipline:** Enforce a strict 4px/8px spacing scale; verify optical alignment of icons with text, consistent card padding, and clean table column alignment.
3. **Typography Craft:** Fix cramped line heights, orphan headings, inconsistent font weights, and missing `tabular-nums` on financial/metric tables.
4. **Interactive States:** Verify hover, active, focus-visible, disabled, and loading states on every button, input, and row.
5. **Responsive & Overflow Stress Test:** Check long user names, zero-item empty states, mobile breakpoints, and horizontal overflow.
6. **Visual Verification:** Re-capture screenshots via `.agents/agents/browser-subagent.md` to confirm every fix visually.
