from pathlib import Path
import sys,zipfile
if len(sys.argv)!=2: raise SystemExit('Usage: python install-fonts.py "path/to/font(6).zip"')
folder=Path(__file__).resolve().parent/'site'/'assets'/'fonts';folder.mkdir(parents=True,exist_ok=True)
with zipfile.ZipFile(sys.argv[1]) as archive:
 for weight in ('Regular','Medium','Bold'):
  name=f'HelveticaNowDisplay-{weight}.woff2'; matches=[n for n in archive.namelist() if Path(n).name==name]
  if len(matches)!=1: raise SystemExit(f'Missing or ambiguous {name}')
  (folder/name).write_bytes(archive.read(matches[0]));print('Installed',name)
