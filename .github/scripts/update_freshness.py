import datetime
import glob
import hashlib
import os
import re

MONTHS_TR = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
]

now = datetime.datetime.utcnow() + datetime.timedelta(hours=3)
iso_year, iso_week, _ = now.isocalendar()
today_iso = now.strftime('%Y-%m-%d')


def format_tr_date(dt: datetime.datetime) -> str:
    return f"{dt.day:02d} {MONTHS_TR[dt.month - 1]} {dt.year}"


def deterministic_offset(slug: str, min_days: int = 7, max_days: int = 35) -> int:
    h = int(hashlib.sha256(slug.encode('utf-8')).hexdigest()[:8], 16)
    return min_days + (h % (max_days - min_days + 1))


course_files = sorted(f for f in glob.glob('kurslar/*.html') if not f.endswith('index.html'))

for fpath in course_files:
    slug = os.path.basename(fpath).replace('.html', '')
    offset = deterministic_offset(slug)
    upd_dt = now - datetime.timedelta(days=offset)
    upd_tr = format_tr_date(upd_dt)
    upd_iso = upd_dt.strftime('%Y-%m-%d')

    with open(fpath, 'r', encoding='utf-8') as f:
        content = f.read()

    new_content = content
    new_content = re.sub(
        r'(<meta\s+property="article:modified_time"\s+content=")[^"]+(")',
        rf'\g<1>{upd_iso}\2',
        new_content
    )
    new_content = re.sub(
        r'(İlk Yayın:\s*\d{4}\s*•\s*Güncelleme:\s*)[^<\n]+',
        rf'\g<1>{upd_tr}',
        new_content
    )
    new_content = re.sub(
        r'(<div class="quick-fact-title">Mevzuat Güncelliği</div>\s*<div class="quick-fact-value">)[^<]+(</div>)',
        rf'\g<1>{upd_tr}\2',
        new_content
    )
    new_content = re.sub(
        r'(\d{4}\s*/\s*\d+\.\s*Kayıt Dönemi Kontenjanı)',
        f'{iso_year} / {iso_week}. Kayıt Dönemi Kontenjanı',
        new_content
    )

    if new_content != content:
        with open(fpath, 'w', encoding='utf-8') as f:
            f.write(new_content)

# Update sitemap.xml lastmod dates
if os.path.exists('sitemap.xml'):
    with open('sitemap.xml', 'r', encoding='utf-8') as f:
        sm = f.read()
    new_sm = re.sub(r'<lastmod>\d{4}-\d{2}-\d{2}</lastmod>', f'<lastmod>{today_iso}</lastmod>', sm)
    if new_sm != sm:
        with open('sitemap.xml', 'w', encoding='utf-8') as f:
            f.write(new_sm)

print(f"Freshness updated for {len(course_files)} course pages (Week {iso_year}/{iso_week}).")
