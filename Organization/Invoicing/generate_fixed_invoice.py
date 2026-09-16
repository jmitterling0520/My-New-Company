#!/usr/bin/env python3
"""Generate a fixed-fee (milestone) invoice PDF."""

import argparse
import re
import sys
from datetime import datetime
from pathlib import Path

try:
    from fpdf import FPDF
    from fpdf.fonts import FontFace
except ImportError:
    print("Installing fpdf2...")
    import subprocess

    subprocess.check_call([sys.executable, "-m", "pip", "install", "fpdf2", "-q"])
    from fpdf import FPDF
    from fpdf.fonts import FontFace

PROVIDER_NAME = "Fresh Roots Consulting, LLC"
PROVIDER_ADDRESS = "1100 S Second Ave, Alpena, MI 49707"


def parse_iso_date(s: str) -> datetime:
    try:
        return datetime.strptime(s.strip(), "%Y-%m-%d")
    except ValueError:
        print(f"Error: dates must be YYYY-MM-DD (got {s!r})", file=sys.stderr)
        sys.exit(1)


def fmt_long(d: datetime) -> str:
    return d.strftime("%B %d, %Y").replace(" 0", " ")


def fmt_money(amount: float) -> str:
    return f"${amount:,.2f}"


def latin1_safe(text: str) -> str:
    """Helvetica core fonts are Latin-1; replace common Unicode punctuation."""
    return (
        text.replace("\u2014", "-")
        .replace("\u2013", "-")
        .replace("\u2018", "'")
        .replace("\u2019", "'")
        .replace("\u201c", '"')
        .replace("\u201d", '"')
        .replace("\u00a7", "Section ")
        .replace("§", "Section ")
    )


def main() -> None:
    script_dir = Path(__file__).resolve().parent
    project_root = script_dir.parent.parent
    logo_path = (project_root / "Website" / "public" / "Fresh-roots-Logo-transparent.png").resolve()
    sent_dir = script_dir / "sent"

    parser = argparse.ArgumentParser(
        description="Generate a fixed-fee milestone invoice PDF into Organization/Invoicing/sent/."
    )
    parser.add_argument("--invoice", required=True, help="Invoice number (e.g. FR-2026-002)")
    parser.add_argument("--client", required=True, help="Bill-to company name")
    parser.add_argument("--attn", default="", help="Attention / contact name")
    parser.add_argument("--email", default="", help="Client email")
    parser.add_argument("--issue-date", required=True, metavar="YYYY-MM-DD")
    parser.add_argument("--due-date", required=True, metavar="YYYY-MM-DD")
    parser.add_argument("--description", required=True, help="Line-item description")
    parser.add_argument("--amount", required=True, type=float)
    parser.add_argument("--terms", default="Net 15")
    parser.add_argument("--note", default="", help="Footer note under the line items")
    parser.add_argument(
        "--output",
        default="",
        help="PDF basename or path. Default: {invoice}_{sanitized_client}.pdf in sent/.",
    )
    args = parser.parse_args()

    issue = parse_iso_date(args.issue_date)
    due = parse_iso_date(args.due_date)
    amount = float(args.amount)

    if args.output:
        out_path = Path(args.output)
        if not out_path.is_absolute():
            out_path = (sent_dir / out_path).resolve()
    else:
        safe = re.sub(r"[^\w\s\-]", "", args.client)
        safe = re.sub(r"\s+", "_", safe.strip()) or "Client"
        out_path = sent_dir / f"{args.invoice}_{safe}.pdf"

    out_path.parent.mkdir(parents=True, exist_ok=True)

    pdf = FPDF()
    pdf.set_auto_page_break(auto=True, margin=15)
    pdf.add_page()

    if logo_path.exists():
        pdf.image(str(logo_path), x=10, y=10, h=22)
        pdf.set_y(35)
    else:
        pdf.set_y(10)

    pdf.set_font("Helvetica", "B", 14)
    pdf.cell(0, 8, PROVIDER_NAME, new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("Helvetica", "", 11)
    pdf.cell(0, 6, PROVIDER_ADDRESS, new_x="LMARGIN", new_y="NEXT")
    pdf.ln(4)

    pdf.set_font("Helvetica", "B", 16)
    pdf.cell(0, 8, "INVOICE", new_x="LMARGIN", new_y="NEXT")
    pdf.ln(2)

    meta = [
        ("Invoice number", args.invoice),
        ("Issue date", fmt_long(issue)),
        ("Due date", fmt_long(due)),
        ("Terms", args.terms),
        ("Amount due", fmt_money(amount)),
    ]
    pdf.set_font("Helvetica", "", 11)
    label_w = 42
    for label, value in meta:
        pdf.set_font("Helvetica", "B", 11)
        pdf.cell(label_w, 6, f"{label}:")
        pdf.set_font("Helvetica", "", 11)
        pdf.cell(0, 6, value, new_x="LMARGIN", new_y="NEXT")

    pdf.ln(6)
    pdf.set_font("Helvetica", "B", 11)
    pdf.cell(0, 6, "Bill to", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("Helvetica", "", 11)
    pdf.cell(0, 6, latin1_safe(args.client), new_x="LMARGIN", new_y="NEXT")
    if args.attn:
        pdf.cell(0, 6, f"Attn: {latin1_safe(args.attn)}", new_x="LMARGIN", new_y="NEXT")
    if args.email:
        pdf.cell(0, 6, args.email, new_x="LMARGIN", new_y="NEXT")

    pdf.ln(8)
    table_data = [
        ("Description", "Amount"),
        (latin1_safe(args.description), fmt_money(amount)),
        ("Total", fmt_money(amount)),
    ]
    pdf.set_font("Helvetica", size=10)
    bold_style = FontFace(emphasis="BOLD")
    with pdf.table(
        col_widths=(140, 40),
        line_height=pdf.font_size * 1.6,
        first_row_as_headings=True,
    ) as table:
        for i, row_data in enumerate(table_data):
            row = table.row()
            style = bold_style if i == 0 or i == len(table_data) - 1 else None
            align = ("LEFT", "RIGHT")
            for j, cell_text in enumerate(row_data):
                row.cell(str(cell_text), style=style, align=align[j])

    if args.note:
        pdf.ln(6)
        pdf.set_font("Helvetica", "", 10)
        pdf.multi_cell(0, 5, latin1_safe(args.note))

    pdf.ln(8)
    pdf.set_font("Helvetica", "B", 11)
    pdf.cell(0, 6, "Payment", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("Helvetica", "", 10)
    pdf.multi_cell(
        0,
        5,
        f"Please make payment payable to {PROVIDER_NAME}. "
        f"Mailing address: {PROVIDER_ADDRESS}.",
    )
    pdf.ln(4)
    pdf.cell(0, 6, "Thank you for your business.", new_x="LMARGIN", new_y="NEXT")

    pdf.output(str(out_path))
    print(f"Created: {out_path}")


if __name__ == "__main__":
    main()
