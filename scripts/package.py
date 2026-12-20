"""Create a deterministic, unpackable Chrome release from runtime files only."""
import json
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
ext = root / 'extension'
manifest = json.loads((ext / 'manifest.json').read_text(encoding='utf-8'))
paths = {'manifest.json', 'src/popup/popup.js', 'src/popup/popup.css',
         manifest['action']['default_popup'], manifest['background']['service_worker']}
paths.update(manifest['icons'].values())
paths.update(manifest['action']['default_icon'].values())
for group in manifest['content_scripts']:
    paths.update(group['js'])
for lang in ('en', 'zh_CN'):
    paths.add(f'_locales/{lang}/messages.json')
archive = root / 'dist' / 'DuskSwitch-Chrome.zip'
archive.parent.mkdir(exist_ok=True)
with ZipFile(archive, 'w') as z:
    for name in sorted(paths | {'LICENSE', 'NOTICE'}):
        base = root if name in {'LICENSE', 'NOTICE'} else ext
        src = base / name
        if '..' in src.parts or src.resolve() != src or not src.is_file():
            raise ValueError(name)
        info = ZipInfo(name)
        info.create_system = 3
        info.external_attr = 0o100644 << 16
        z.writestr(info, src.read_bytes(), compress_type=ZIP_DEFLATED, compresslevel=9)
print(archive.name, manifest['version'], archive.stat().st_size, 'bytes')
