+++
title = "R Language"
sort_by = "title"

[extra]
updated = 2027-01-01
see_also = []
+++

{{ <hidden page={page} section={section} /> }}


# Linter

```R, header=.lintr
linters: linters_with_defaults(
  whitespace_linter = NULL,
  indentation_linter = NULL
)
```

```R, header=.lintr.R
linters <- linters_with_defaults(
  whitespace_linter = NULL,
  indentation_linter = NULL
)
```


# R Markdown
```
Rscript -e "install.packages(c('rmarkdown', 'knitr'), repos='https://cloud.r-project.org', dependencies=TRUE)"
```

```
scoop install pandoc
```

## LintR

```{r}
# nolint start: indentation_linter, whitespace_linter
```

```{r}
# nolint end
```
