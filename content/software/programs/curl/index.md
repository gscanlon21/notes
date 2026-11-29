+++
title = "Curl"
description = "A command line tool and library for transferring data with URLs."


[extra]
site = "https://curl.se/"
updated = 2021-01-01
see_also = []
+++

{{ <hidden page={page} section={section} /> }}




## Pretty-Print JSON Response
Combines the JSON response with [jq](/jq#jq) to output the JSON results to the terminal window. That can further be piped to `Set-ClipBoard` to save the results to the system clipboard.

```powershell
curl "https://ascallion.com/software/programs/curl/sample.json" -H @{ Accept = "application/json" } -ContentType 'application/json' -UseBasicParsing | ForEach-Object { echo $_.Content } | jq '.'
```