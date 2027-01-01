+++
title = "SSH"
description = ""

[extra]
updated = 2021-01-01
see_also = []
+++

{{ <hidden page={page} section={section} /> }}



# Windows Powershell

## Generate Keys
```powershell
ssh-keygen
```

## Agent

To start the SSH Agent on Windows, run the following as an administrator
```powershell
# Set the ssh-agent to auto start
Get-Service -Name ssh-agent | Set-Service -StartupType Automatic
```
```powershell
# Start the ssh-agent for the current session
Start-Service ssh-agent
```
```powershell
# To add a private SSH Key on windows, run
ssh-add path/to/.ssh/id_rsa
```