+++
title = "Measures"
in_search_index = false

[extra]
updated = 2026-01-01
site_version = 1
toc_level = 3
see_also = []
+++


# Overview

**What is a Measure?**
: A measure is a reusable calculation.


# Samples

**Total Items**
: `Total Items = COUNTROWS('table_name')`

**Total Filtered Items**
: `Total Items = CALCULATE(COUNTROWS('table_name'), 'table_name'[Active] = TRUE())`

**Distinct Applications**
: `Total Items = DISTINCTCOUNT('table_name'[Column Name])`
