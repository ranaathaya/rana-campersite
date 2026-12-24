---
---
// Dibuat otomatis oleh GitHub Pages dari isi folder tamu. Tidak perlu diedit.
window.TAMU=[{% for f in site.static_files %}{% if f.path contains "/tamu/" %}{{ f.name | jsonify }},{% endif %}{% endfor %}];
