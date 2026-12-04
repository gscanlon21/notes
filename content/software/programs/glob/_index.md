+++
title = "Glob"
description = ""
aliases = ["glob"]

[extra]
updated = 2027-01-01
see_also = []
+++

{{ <hidden page={page} section={section} /> }}


> [!NOTE]
> Paths are separated by / and not \ even on Windows. But when applied, glob patterns will match paths with both slash and backslashes.


# Glob Pattern Reference

`/` 
: to separate path segments

`*` 
: to match zero or more characters in a path segment

`?`
: to match on one character in a path segment

`**`
: to match any number of path segments, including none

`{}`
:  to group conditions (for example {**/*.html,**/*.txt} matches all HTML and text files)

`[]`
:  to declare a range of characters to match (example.[0-9] to match on example.0, example.1, …)

`[!...]`
: to negate a range of characters to match (example.[!0-9] to match on example.a, example.b, but not example.0)

