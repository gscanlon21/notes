+++
title = "Microsoft SQL Server"
sort_by = "title"

[extra]
updated = 2025-01-01
see_also = [
  { title = "Powershell Commands", href = "https://dbatools.io/" },
]
+++

{{ <hidden page={page} section={section} /> }}


# Microsoft SQL Server

## Metadata

```sql, header=View the Service Name and Account

SELECT servicename, service_account
FROM sys.dm_server_services
GO
```

## Syntax

### Creating Indexes

```sql, header=Create a Unique Index
CREATE UNIQUE INDEX idx_tablename_columnname ON tablename (columnname);
```

```sql, header=Create a Clustered Index
CREATE UNIQUE INDEX idx_tablename_columnname ON tablename (columnname);
```

```sql, header=Create a Non-Clustered Index
CREATE INDEX idx_tablename_columnname ON tablename (columnname);
```

### Literals with Join

The [VALUES](https://docs.microsoft.com/en-us/sql/t-sql/queries/table-value-constructor-transact-sql?view=sql-server-ver15) constructor can be used to create a table of literals for use inside a query:

```sql

SELECT *
FROM (VALUES (@Id, @title), (1123, 'title')) AS literals (Id, Title)
    LEFT JOIN Table_Name ON Table_Name.Id = literals.Id
```

## Table Types

```sql, header=View User-Defined Table Types

SELECT * FROM [sys].[objects]
WHERE [type] = 'TT'
ORDER BY create_date DESC
```
