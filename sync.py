# Ambil kalender iCal dari OTA, tulis availability.js
import os,re,json,datetime,urllib.request
booked,ok={},0
for kamar in ("cabin","kecil","besar"):
    booked[kamar]=[]
    # satu link per baris; tambahkan juga tanggal pesanan langsung di manual.json
    for url in os.environ.get("ICAL_"+kamar.upper(),"").split():
        req=urllib.request.Request(url,headers={"User-Agent":"Mozilla/5.0"})
        text=urllib.request.urlopen(req,timeout=30).read().decode()  # gagal = berhenti, data lama dipertahankan
        if "BEGIN:VCALENDAR" not in text: raise SystemExit("Bukan file iCal: "+kamar)
        ok+=1
        for ev in text.split("BEGIN:VEVENT")[1:]:
            a=re.search(r"DTSTART[^:\n]*:(\d{8})",ev); b=re.search(r"DTEND[^:\n]*:(\d{8})",ev)
            if a and b: booked[kamar].append([f"{x[:4]}-{x[4:6]}-{x[6:]}" for x in (a[1],b[1])])
for k,v in json.load(open("manual.json")).items(): booked.setdefault(k,[]).extend(v)
now=datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds") if ok else None
open("availability.js","w").write("window.AVAIL="+json.dumps({"updated":now,"booked":booked})+";\n")
