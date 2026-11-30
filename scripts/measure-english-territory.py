"""Measure dated English fills on the main map. Requires Node, NumPy and Pillow.

Run from any directory with: python scripts/measure-english-territory.py
Use --node to specify the Node executable when it is outside PATH.
"""

import argparse
from collections import defaultdict
from datetime import date
import hashlib
import json
from pathlib import Path
import re
import subprocess

import numpy as np
from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
START, END = "1500-01-01", "1700-12-31"
NON_ENGLISH_DEEDS = {
    "Cacapeteyno and Pewihas • Pagganck conveyance",
    "Shelter Island • Dutch restoration patent",
}


def load_records(node):
    # Use the same data modules, in the same order, as the main page.
    entry = (ROOT / "index.html").read_text(encoding="utf-8")
    files = re.findall(r'<script src="(js/authority-[^"]+\.js)"', entry)
    loader = """
        const fs = require('node:fs');
        const vm = require('node:vm');
        const context = vm.createContext({window: {authorityRecords: []}});
        for (const name of process.argv.slice(1)) {
          vm.runInContext(fs.readFileSync(name, 'utf8'), context, {filename: name});
        }
        process.stdout.write(JSON.stringify(context.window.authorityRecords));
    """
    data = subprocess.check_output([node, "-e", loader, *files], cwd=ROOT)
    records = json.loads(data.decode("utf-8"))
    deed_names = {record["name"] for record in records if record["status"] == "deed-extent"}
    if not NON_ENGLISH_DEEDS <= deed_names:
        raise ValueError("Review the non-English deed exclusions after a data change.")
    return records


def display_day(value):
    year_month_day = value.split("-")
    normalized = "-".join(year_month_day + ["01"] * (3 - len(year_month_day)))
    return date.fromisoformat(normalized).isoformat()


def land_inside(ring, land):
    """Return indices of dry pixel centers inside the polygon's even-odd fill."""
    height, width = land.shape
    vertices = np.asarray(ring, dtype=float)
    if vertices.shape[0] < 3 or vertices.shape[1] != 2 or not np.isfinite(vertices).all():
        raise ValueError(f"Invalid polygon: {ring}")
    first = vertices
    second = np.roll(vertices, -1, axis=0)
    x1, y1 = first.T
    x2, y2 = second.T
    rows = []
    for y in range(max(0, int(y1.min())), min(height, int(np.ceil(y1.max())))):
        center = y + 0.5
        crosses = (y1 > center) != (y2 > center)
        intersections = np.sort(x1[crosses] + (center - y1[crosses]) *
                                (x2[crosses] - x1[crosses]) / (y2[crosses] - y1[crosses]))
        for left, right in intersections.reshape(-1, 2):
            start = max(0, int(np.ceil(left - 0.5)))
            stop = min(width, int(np.ceil(right - 0.5)))
            if stop > start:
                cols = np.flatnonzero(land[y, start:stop]) + start
                rows.append((y * width + cols).astype(np.int32))
    return np.concatenate(rows) if rows else np.empty(0, dtype=np.int32)


def measure(records, land, status):
    transitions = defaultdict(list)
    sizes = {}
    ring_cache = {}
    for record in records:
        if record["status"] != status or not record.get("ring") or record["name"] in NON_ENGLISH_DEEDS:
            continue
        ring = tuple(map(tuple, record["ring"]))
        if ring not in ring_cache:
            ring_cache[ring] = land_inside(ring, land)
        pixels = ring_cache[ring]
        sizes[record["name"]] = int(pixels.size)
        start = max(START, display_day(record["from"]))
        end = display_day(record["until"]) if record.get("until") else None
        if start <= END and (not end or start < end):
            transitions[start].append((1, record, pixels))
            if end and end <= END:
                transitions[end].append((-1, record, pixels))

    coverage = np.zeros(land.size, dtype=np.int16)
    ever_covered = np.zeros(land.size, dtype=bool)
    total = 0
    rows = []
    for day, events in sorted(transitions.items()):
        touched = np.unique(np.concatenate([pixels for _, _, pixels in events]))
        before = coverage[touched] > 0
        # All changes on a slider day apply together.
        for sign, _, pixels in events:
            coverage[pixels] += sign
        if (coverage[touched] < 0).any():
            raise ValueError(f"Invalid coverage count on {day}")
        after = coverage[touched] > 0
        increase = after & ~before
        gained = int(np.count_nonzero(increase))
        lost = int(np.count_nonzero(before & ~after))
        first_seen = int(np.count_nonzero(increase & ~ever_covered[touched]))
        ever_covered[touched[after]] = True
        total += gained - lost
        rows.append((day, gained, lost, total, first_seen, events))
    if total != int(np.count_nonzero(coverage)):
        raise ValueError("Closing area does not reconcile.")
    return rows, sizes


def table(rows):
    yield "| Slider date | Added | First shown | Removed | Net | Total | Record changes and sources |"
    yield "|---|---:|---:|---:|---:|---:|---|"
    for day, gained, lost, total, first_seen, events in rows:
        sources = []
        for sign, record, _ in events:
            label = record["name"].replace("|", "·")
            precision = record["from"] if sign > 0 else record["until"]
            marker = f" ({precision} precision)" if len(precision) < 10 else ""
            sources.append(f"{'+' if sign > 0 else '−'} [{label}]({record['url']}){marker}")
        net = gained - lost
        yield f"| {day} | {gained:,} | {first_seen:,} | {lost:,} | {net:+,} | {total:,} | {' · '.join(sources)} |"


def unmeasured_table(records):
    yield "| Region | Start | End (exclusive) | Location in data | Record and source |"
    yield "|---|---|---|---|---|"
    ordered = sorted(records, key=lambda record: (
        record["region"], display_day(record["from"]), record["name"]
    ))
    for record in ordered:
        start = record["from"]
        end = record.get("until") or "—"
        location = "Point" if record.get("point") else "Region"
        name = record["name"].replace("|", "·")
        yield f'| {record["region"]} | {start} | {end} | {location} | [{name}]({record["url"]}) |'


def report(records, land):
    english, english_sizes = measure(records, land, "english")
    deeds, deed_sizes = measure(records, land, "deed-extent")
    land_count = int(np.count_nonzero(land))
    english_close = english[-1][3]
    growth_dates = sum(row[1] > 0 for row in english)
    net_growth_dates = sum(row[1] > row[2] for row in english)
    first_seen_dates = sum(row[4] > 0 for row in english)
    claim_growth_dates = sum(row[1] > 0 for row in deeds)
    english_records = [record for record in records if record["status"] == "english"]
    unmeasured = [record for record in english_records if not record.get("ring")]
    point_count = sum(bool(record.get("point")) for record in unmeasured)
    regional_count = len(unmeasured) - point_count
    peaks = sorted(english, key=lambda row: row[1] - row[2], reverse=True)[:5]
    records_hash = hashlib.sha256(json.dumps(records, ensure_ascii=False, sort_keys=True).encode("utf-8")).hexdigest()
    mask_hash = hashlib.sha256(land.tobytes()).hexdigest()
    lines = [
        "# English territory growth on the main map, 1500–1700", "",
        f"The solid-red layer has **{growth_dates} dates that add mapped land**, of which **{net_growth_dates} are net increases**. "
        f"At **{first_seen_dates} dates** at least some of the added land had never previously been shown red. "
        f"At 1700-12-31 the union covers **{english_close:,} dry artwork pixels**, or "
        f"**{100 * english_close / land_count:.2f}%** of the sheet’s {land_count:,} registered dry pixels.", "",
        "This ledger measures the current map reconstruction. Its red areas include occupied cores, allotments "
        "and municipal jurisdictions at different scales. Artwork pixels are a count of painted land at zoom-5 "
        "resolution. The drawing has uneven scale and does not provide a real-world acreage conversion. "
        "Some dates mark the first evidence for a wider extent. For example, the Barnstable addition in 1692 "
        "uses a dated reconstruction of an already established township. "
        "[Map benchmarks and boundary evidence](english-territory-map-benchmarks.md).", "",
        "## Largest net expansions of the red layer", "",
    ]
    for day, gain, loss, _, first_seen, events in peaks:
        added = ", ".join(record["name"] for sign, record, _ in events if sign > 0)
        lines.append(f"- **{day}** added **{gain - loss:,}** net dry pixels, including "
                     f"**{first_seen:,}** first shown in red. {added}.")
    check_days = [
        "1500-01-01", "1600-01-01", "1621-01-04", "1637-06-05", "1664-09-08",
        "1665-03-09", "1673-08-13", "1674-11-10", "1676-04-08", "1700-12-31",
    ]
    lines.extend(["", "## Timeline checkpoints", "",
                  "| Slider date | Red land on the map | That day’s net change |",
                  "|---|---:|---:|"])
    for checkpoint in check_days:
        total, change = 0, 0
        for day, gain, loss, area, _, _ in english:
            if day > checkpoint:
                break
            total = area
            change = gain - loss if day == checkpoint else 0
        lines.append(f"| {checkpoint} | {total:,} | {change:+,} |")
    lines.extend([
        "", "## English administration and occupied land", "",
        "The table includes every date when a solid-red polygon enters or leaves, including dates that change "
        "jurisdiction without moving a boundary. First shown counts pixels with no previous solid-red phase. "
        "Land added and removed are calculated on the land union, so "
        "a survey replacement may do both on the same day. A zero increase may also mean the footprint was "
        "already covered by another English polygon.", "",
        *table(english),
        "", "## Land described by deeds, grants and patents", "",
        f"This separate ledger has **{claim_growth_dates} dates adding land to the recorded deed geometries**. "
        "These geometries are retained for analysis. On the map, their descriptions and sources appear in the timeline events. "
        "It includes disputed and undivided "
        "interests such as Tuckernuck. The geographic scope drawn for such an instrument can exceed its share in "
        "title. Some records describe purchases with retained Indigenous rights. The two groups overlap, so their "
        "totals cannot be added. A deed phase can end when the map starts showing the tract under a red town "
        "government, with no corresponding loss of property.", "",
        *table(deeds),
        "", "## Coverage and method", "",
        "The calculation reads the authority modules loaded by the main page. It tests pixel centers against each "
        "polygon and intersects the result with the map’s territory mask at a threshold of 128. It counts each dry "
        "pixel once per group on every effective date. Entries ending on a day are removed on that day. Month- and "
        "year-level dates use the slider’s first day of the period as a display convention. The listed records "
        "and source links document the reason for each change.", "",
        "Points and regional records carry no area measurement. This includes places such as inland upper Hudson "
        "or Maine settlements that cannot be reliably positioned on the main artwork. The ledger counts only "
        "dated outlines already drawn in the map, so it cannot supply every historical acquisition or quantify "
        "territory outside the mapped boundaries.", "",
        "The dashed group excludes the Dutch Pagganck conveyance and Shelter Island restoration patent. The list is "
        "explicit because the main map uses the same brown style for deeds from different jurisdictions.", "",
        "See the [historical cross-check](english-territory-source-audit.md) for stated historical dimensions, "
        "major area gaps and apparent changes caused by the map’s choice of outlines.", "",
        f"The analysis measured {len(english_sizes)} red and {len(deed_sizes)} dashed area records. "
        f"The loaded modules also contain {point_count} English point records and {regional_count} English "
        "records without positions. "
        "Reproduce the ledger with `scripts/measure-english-territory.py`.", "",
        f"- Authority records SHA-256: `{records_hash}`",
        f"- Thresholded land mask SHA-256: `{mask_hash}`", "",
    ])
    zero = sorted({name for sizes in (english_sizes, deed_sizes) for name, count in sizes.items() if count == 0})
    if zero:
        lines.extend(["Outlines with no measurable dry pixels: " + ", ".join(zero) + ".", ""])
    lines.extend([
        "## English records with unknown mapped area", "",
        "These records document town formation, settlement and changes in jurisdiction with no fitted perimeter. "
        "An entry may describe a change within existing English territory. The dates retain the records’ stored precision.", "",
        "<details>", "<summary>Show dated records without polygons</summary>", "",
        *unmeasured_table(unmeasured),
        "", "</details>", "",
    ])
    return "\n".join(lines)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--node", default="node")
    parser.add_argument("--output", type=Path, default=ROOT / "reports" / "english-territory-growth.md")
    args = parser.parse_args()
    with Image.open(ROOT / "hydro" / "territory-mask.png") as mask:
        land = np.asarray(mask.convert("L")) >= 128
    args.output.write_text(report(load_records(args.node), land), encoding="utf-8")
