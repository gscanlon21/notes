+++
title = "Snippets"
description = ""

[extra]
updated = 2027-01-01
see_also = [
  { title = "Regex Tester", href = "https://regexr.com" }
]
+++

{{ <hidden page={page} section={section} /> }}


> [!TIP]
> Expand the horizontal snowman in vscode to specify files to include or exclude.


# Snippets

```header=Remove Word Parts
^\w*/[aoi]$\n:.*\n
```

```header=Remove Suffixes
^-\w*$\n:.*\n
```

```header=Remove Prefixes
^\w*-$\n:.*\n
```

```header=Delete Lines Containing
^.*("Permalink").*\r?\n?
```

# Newline Sentences

**Options**
: - [x] Match Case

**Find**
: `((?:^|\s)[\[\(\w\d\.,\)\]]{4,}\.) ([A-Z])`

**Replace**
: `$1\n$2`


# Numbered References

**Options**
: - [x] Match Case

**Find**
: `(\s\b[a-zA-Z]+)(\d{1,3}(?:,\d{0,3})?)([.,](?:\s|$))`

**Replace**
: `$1[^$2]$3`

