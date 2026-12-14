+++
title = "Zola"
description = "Your one-stop static site engine."

[extra]
site = "https://www.getzola.org"
updated = 2027-01-01
see_also = [
	{ title = "Tera Templating", href = "https://keats.github.io/tera/docs/"},
	{ title = "Zola Documentation", href = "https://www.getzola.org/documentation/getting-started/overview/"},
]
+++

{{ <hidden page={page} section={section} /> }}



# Root

```powershell, header=Serve
cd \code\notes; zola serve --debounce 1000;
```

```powershell, header=Build and Serve
cd \code\notes\content\submodule; Get-ChildItem -Directory -Exclude '_*' | ForEach-Object { zola --root $_.FullName build; Start-Sleep -Milliseconds 1000; }; cd "C:\code\notes"; zola serve --debounce 1000;
```


# Subsections

```powershell, header=Build Subsections
cd \code\notes\content\submodule; Get-ChildItem -Directory -Exclude '_*' | ForEach-Object { zola --root $_.FullName build; Start-Sleep -Milliseconds 1000; };
```

```bash, header=Build Subsections
cd /mnt/c/code/notes/content/submodule && for dir in */; do sudo zola --root "$PWD/$dir" build; done
```


# Git

```powershell, header=Pull
cd \code\notes\content\submodule; git checkout main; git pull origin main; cd \code\notes; git checkout main; git pull origin main;
```

```powershell, header=Push
cd \code\notes\content\submodule; git add -A; git commit -m "s"; git push origin main; cd \code\notes; git add -A; git commit -m "s"; git push origin main;
```
