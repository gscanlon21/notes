+++
title = "Semantic Model"
description = ""
sort_by = "title"

[extra]
updated = 2026-01-01
see_also = []
+++

{{ <hidden page={page} section={section} /> }}


# Calculated Columns

```
Student = 'Profiles'[id] & " - " & 'Profiles'[name]
```
```
Active = IF('Opportunities'[active_flag] = TRUE() && 'Opportunities'[deadline] >= TODAY(), TRUE(), FALSE())
```
```
Text.BeforeDelimiter([icci_pageurl], "?")
```


# Measures

```
Selected Student = SELECTEDVALUE(Profiles[Student], "Select a Student")
```
```
Student Selected = IF(HASONEVALUE(Profiles[Student]), 1, 0)
```
```
Distinct Views = COUNTROWS(
  SUMMARIZE(
      PageViews,
      PageViews[Page],
      PageViews[icci_user],
      PageViews[icci_opportunity]
  )
)
```