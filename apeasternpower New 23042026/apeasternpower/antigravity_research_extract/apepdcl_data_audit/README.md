# APEPDCL Data Audit Project

This project contains Python scripts designed for strict database alignment, gap analysis, and cross-checks inside the `epdatabank` and `epreports` Oracle database schemas for the APEPDCL infrastructure.

## Setup
No third-party packages are required. Only Python standard library modules (`os`, `json`, `sys`, `time`, `urllib`) are used.

## Usage
Run the main validation scripts from the root directory:
```bash
python master_audit.py
```
```bash
python epdatabank_full_scan.py
```

## Description of Files
- `master_audit.py`: The main orchestrator traversing the databases and building inventories.
- `epdatabank_full_scan.py`: Analyzes the structures in `epdatabank`.
- `analyze_missing.py`: Reviews missing entries for the 4M gap report.
- `reconcile.py`: Cross checks references between database schemas. 
