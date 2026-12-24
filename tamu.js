---
---
window.TAMU=[{% for f in site.static_files %}{% if f.path contains "/tamu/" %}{{ f.name | jsonify }},{% endif %}{% endfor %}];
