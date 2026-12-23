import datetime
import json
import os
import re
import urllib.request

booked = {"cabin": [], "kecil": [], "besar": []}
synced_sources = 0

for room in booked:
    for url in os.environ.get("ICAL_" + room.upper(), "").split():
        request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 RanaCampersiteCalendarSync"})
        with urllib.request.urlopen(request, timeout=30) as response:
            calendar = response.read().decode("utf-8")
        if "BEGIN:VCALENDAR" not in calendar:
            raise SystemExit("Sumber iCal tidak valid untuk: " + room)
        synced_sources += 1
        calendar = calendar.replace("\r\n ", "").replace("\n ", "")
        for event in calendar.split("BEGIN:VEVENT")[1:]:
            start = re.search(r"DTSTART(?:;[^:]*)?:(\d{8})", event)
            end = re.search(r"DTEND(?:;[^:]*)?:(\d{8})", event)
            if start and end:
                a, b = start.group(1), end.group(1)
                booked[room].append([f"{a[:4]}-{a[4:6]}-{a[6:]}", f"{b[:4]}-{b[4:6]}-{b[6:]}"])

with open("manual.json", encoding="utf-8") as file:
    manual = json.load(file)
for room, events in manual.items():
    if room in booked:
        booked[room].extend(events)

updated = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds") if synced_sources else None
with open("availability.js", "w", encoding="utf-8") as file:
    file.write("window.AVAIL=" + json.dumps({"updated": updated, "booked": booked}) + ";\n")
