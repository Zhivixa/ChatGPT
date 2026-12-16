import pathlib, json, re, zipfile, hashlib, sys, posixpath
from pathlib import Path
root=Path("plugins/orax")
out=Path("build/orax")
out.mkdir(parents=True,exist_ok=True)
files=[root/"plugin.json",root/"mcp.json",root/".codex-plugin/plugin.json",root/"README.md",root/"CHANGELOG.md"]
for folder in ("skills","docs"):
    files+=sorted(p for p in (root/folder).rglob("*") if p.is_file())
assert all(p.is_file() and not p.is_symlink() for p in files)
paths={p.relative_to(root).as_posix():p for p in files}
assert len(paths)==len(files)
m=json.loads(paths["plugin.json"].read_text())
legacy=json.loads(paths[".codex-plugin/plugin.json"].read_text())
mcp=json.loads(paths["mcp.json"].read_text())
assert m["name"]=="orax" and re.fullmatch(r"(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)",m["version"])
assert m["$schema"]=="https://agent-plugins.org/schemas/1.0.0/plugin.schema.json"
for k in ("name","version","description","author"):
    assert m[k]==legacy[k]
assert legacy["interface"]==m["extensions"]["com.openai"]["interface"]
assert legacy["skills"]=="./skills" and legacy["mcpServers"]=="./mcp.json"
assert len(m["extensions"]["com.openai"]["interface"]["shortDescription"])<=30
assert mcp["$schema"]=="https://agent-plugins.org/schemas/1.0.0/mcp.schema.json"
assert mcp["mcpServers"]=={"orax-gateway":{"type":"streamable-http","url":"https://orax-mcp.zhivixa.workers.dev/mcp","extensions":{"com.openai":{"auth":{"type":"none"}}}}}
expected={"orax-core","orax-workspace","orax-project-management","orax-software-development","orax-infrastructure-it","orax-research-analysis","orax-documentation"}
actual=set()
for name,p in paths.items():
    assert p.suffix in {".md",".json",".yaml",".yml",".svg",".png",".jpg",".jpeg",".webp"}
    assert not name.startswith(("core/","migration/"))
    if re.fullmatch(r"skills/[^/]+/SKILL\.md",name):
        s=p.read_text()
        assert p.stat().st_size<=1048576
        head=re.match(r"^---\n(.*?)\n---\n",s,re.S)
        assert head
        import yaml
        meta=yaml.safe_load(head.group(1))
        assert meta["name"]==p.parent.name
        assert isinstance(meta["description"],str) and meta["description"].strip()
        actual.add(meta["name"])
assert actual==expected,actual
links=0
for name,p in paths.items():
    if p.suffix!=".md":continue
    for target in re.findall(r"\]\(([^)\s]+)\)",p.read_text()):
        if target.startswith(("https://","http://","mailto:","#")):continue
        target=target.split("#")[0]
        if not target:continue
        resolved=posixpath.normpath(posixpath.join(posixpath.dirname(name),target))
        if resolved not in paths:
            raise ValueError(f"Missing packaged reference: {name} -> {target}")
        links+=1
zip_path=out/f'{m["name"]}-{m["version"]}.zip'
with zipfile.ZipFile(zip_path,"w",compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:
    for name,p in sorted(paths.items()):
        info=zipfile.ZipInfo(name,(2026,1,1,0,0,0))
        info.compress_type=zipfile.ZIP_DEFLATED
        info.external_attr=0o100644<<16
        z.writestr(info,p.read_bytes())
with zipfile.ZipFile(zip_path) as z:
    assert set(z.namelist())==set(paths) and z.testzip() is None
    assert all(z.read(n)==p.read_bytes() for n,p in paths.items())
sha=hashlib.sha256(zip_path.read_bytes()).hexdigest()
(zip_path.with_suffix(".zip.sha256")).write_text(f"{sha}  {zip_path.name}\n")
print(f"PASS package {len(paths)} files; {len(actual)} skills; {links} local references; SHA256 {sha}")
