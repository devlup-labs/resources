"""Publish the community READMEs without copying Git or workflow files."""
from pathlib import Path
import re

from mkdocs.structure.files import File, InclusionLevel


def on_files(files, config):
    root = Path(config.config_file_path).parent
    home = (root / "README.md").read_text(encoding="utf-8")
    sources = [root / "README.md", root / "CONTRIBUTING.md"]
    groups = {key: value for item in config.nav for key, value in item.items()
              if isinstance(value, list)}
    listed = {url for entries in groups.values() for item in entries for url in item.values()}
    additions = []
    for index in sorted(root.glob("*/README.md")):
        if index.parent.name.startswith(".") or index.parent == Path(config.docs_dir):
            continue
        sources.extend(path for path in index.parent.iterdir() if path.is_file())
        folder = index.parent.name
        url = f"{folder}/index.md"
        if url in listed:
            continue
        markdown = index.read_text(encoding="utf-8")
        heading = re.search(r"^# (.+)$", markdown, re.MULTILINE)
        title = heading[1].strip() if heading else folder.replace("-", " ").title()
        group = "Explore" if "<!-- category: Explore -->" in markdown else "Learn"
        groups[group].append({title: url})
        if f"{folder}/README.md)" not in home:
            additions.append(f"- [{title}](./{folder}/README.md)")

    if additions:
        home = home.rstrip() + "\n" + "\n".join(additions) + "\n"
    for source in sources:
        name = source.relative_to(root).as_posix()
        if source.name == "README.md":
            name = str(Path(name).with_name("index.md"))
        if source.suffix == ".md":
            body = home if source == root / "README.md" else source.read_text(encoding="utf-8")
            body = body.replace("README.md)", "index.md)")
            body = body.replace("README.md#", "index.md#")
            body = body.replace("./.github/workflows/", "https://github.com/devlup-labs/resources/blob/main/.github/workflows/")
            page = File.generated(config, name, content=body)
            # MkDocs reserves templates/ for theme files. This category is public content.
            if name.startswith("templates/"):
                page.inclusion = InclusionLevel.INCLUDED
            files.append(page)
        else:
            files.append(File.generated(config, name, abs_src_path=str(source)))
