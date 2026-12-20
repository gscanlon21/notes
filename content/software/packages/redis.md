+++
title = "Redis"
description = "An in-memory data structure store."

[extra]
site = "https://redis.io/"
updated = 2021-01-01
see_also = [
  { title = "Download", href = "https://redis.io/download" },
]
+++

{{ <hidden page={page} section={section} /> }}


# Installation

```powershell, header=Via scoop
scoop install redis
```


# Getting Started

```powershell, header=Start the Redis server
redis-server
```

```powershell, header=Check the server is running
redis-cli ping
```