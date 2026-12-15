+++
title = "Date Tables"
description = ""

[extra]
updated = 2026-01-01
site_version = 1
toc_level = 3
see_also = [
  { title = "Set and use date tables in Power BI Desktop", href = "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-date-tables" },
]
+++


# Power Query (M)

```
{% raw %}
let
    Source = List.Dates(
        #date(2020, 1, 1),
        Duration.Days(#date(2030, 12, 31) - #date(2020, 1, 1)) + 1,
        #duration(1, 0, 0, 0)
    ),
    DateTable = Table.FromList(Source, Splitter.SplitByNothing(), {"Date"}),
    ChangedType = Table.TransformColumnTypes(DateTable, {{"Date", type date}}),
    AddYear = Table.AddColumn(ChangedType, "Year", each Date.Year([Date]), Int64.Type),
    AddMonthNumber = Table.AddColumn(AddYear, "Month Number", each Date.Month([Date]), Int64.Type),
    AddMonth = Table.AddColumn(AddMonthNumber, "Month", each Date.MonthName([Date]), type text),
    AddMonthShort = Table.AddColumn(AddMonth, "Month Short", each Text.Start(Date.MonthName([Date]), 3), type text),
    AddQuarter = Table.AddColumn(AddMonthShort, "Quarter", each "Q" & Text.From(Date.QuarterOfYear([Date])), type text),
    AddYearMonth = Table.AddColumn(AddQuarter, "Year-Month", each Date.ToText([Date], "yyyy-MM"), type text),
    AddDay = Table.AddColumn(AddYearMonth, "Day", each Date.Day([Date]), Int64.Type),
    AddDayName = Table.AddColumn(AddDay, "Day Name", each Date.DayOfWeekName([Date]), type text),
    AddDayNumber = Table.AddColumn(AddDayName, "Day Number", each Date.DayOfWeek([Date], Day.Monday) + 1, Int64.Type)
in
    AddDayNumber
{% endraw %}
```

# DAX

```
{% raw %}
DateTable = ADDCOLUMNS(
    CALENDAR(
        DATE(2020, 1, 1),
        DATE(2030, 12, 31)
    ),
    "Year", YEAR([Date]),
    "Month Number", MONTH([Date]),
    "Month", FORMAT([Date], "MMMM"),
    "Month Short", FORMAT([Date], "MMM"),
    "Quarter", "Q" & FORMAT([Date], "Q"),
    "Year-Month", FORMAT([Date], "YYYY-MM"),
    "Day", DAY([Date]),
    "Day Name", FORMAT([Date], "DDDD"),
    "Day Number", WEEKDAY([Date], 2)
)
{% endraw %}
```


# DateTime Column to DateOnly
```
{% raw %}
#"Inserted date" = Table.AddColumn(#"Renamed Columns", "Submitted Date", each DateTime.Date([Submitted]), type nullable date)
{% endraw %}
```