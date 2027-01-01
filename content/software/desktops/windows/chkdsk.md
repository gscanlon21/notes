+++
title = "chkdsk"
description = "Checks the file system and file system metadata of a volume for logical and physical errors. If used without parameters, chkdsk displays only the status of the volume and does not fix any errors. If used with the /f, /r, /x, or /b parameters, it fixes errors on the volume."

[extra]
site = "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/chkdsk"
updated = 2023-01-01
see_also = []
+++

{{ <hidden page={page} section={section} /> }}



```powershell, header=Fix Corrupted Files or Folders, footer=And then restart your computer.
sudo chkdsk /I /C /F
```
