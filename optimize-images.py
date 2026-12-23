"""Shrink oversized covers and screenshots in img/<game>/ in place.

Needs Pillow (pip install pillow). Run: python optimize-images.py
Add --check to list what would change without writing anything.

Only files over their size budget are touched, and only when the result is at
least 15% smaller, so running it again does not keep degrading images.
"""
import io
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent / 'img'
# kind: (longest width, longest height, size budget in KB)
RULES = {
    'banner': (1200, 1200, 120),
    'poster': (600, 900, 110),
    'screenshot': (1920, 1920, 220),
}


def shrink(job):
    path, kind = job
    width, height, budget = RULES[kind]
    before = path.stat().st_size
    if before <= budget * 1024:
        return None
    with Image.open(path) as source:
        profile = source.info.get('icc_profile')
        image = ImageOps.exif_transpose(source).convert('RGB')
    image.thumbnail((width, height), Image.Resampling.LANCZOS)
    output = io.BytesIO()
    if path.suffix.lower() == '.webp':
        image.save(output, 'WEBP', quality=82, method=6, icc_profile=profile)
    else:
        image.save(output, 'JPEG', quality=82, optimize=True, progressive=True, icc_profile=profile)
    data = output.getvalue()
    if len(data) > before * 0.85:
        return None
    if '--check' not in sys.argv:
        path.write_bytes(data)
    return path.relative_to(ROOT).as_posix(), before, len(data)


jobs = [(path, path.stem) for path in ROOT.glob('*/cover/*.jpg') if path.stem in RULES]
jobs += [(path, 'screenshot') for path in ROOT.glob('*/screenshots/*')
         if path.suffix.lower() in {'.jpg', '.jpeg', '.webp'}]
with ThreadPoolExecutor(max_workers=4) as pool:
    results = [result for result in pool.map(shrink, sorted(jobs)) if result]
for name, before, after in results:
    print(f'{before // 1024:5} KB -> {after // 1024:4} KB  {name}')
saved = sum(before - after for _, before, after in results)
print(f'{len(results)} image(s), {saved / 1048576:.1f} MB saved.')
