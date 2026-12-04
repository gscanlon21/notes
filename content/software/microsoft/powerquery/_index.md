+++
title = "Power Query"
description = ""
sort_by = "title"

[extra]
updated = 2026-01-01
see_also = [
  { title = "Grouping or Summarizing Rows", href = "https://learn.microsoft.com/en-us/power-query/group-by" },
]
+++

{{ <hidden page={page} section={section} /> }}


# Snippets

```header=Remove HTML from Rich Text Column
{% raw %}
if [column name] = null then null
else Text.Combine(Html.Table([column name], {{"Text", ":root"}})[Text], " ")
{% endraw %}
```
