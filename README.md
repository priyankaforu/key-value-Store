p# KV-Store: A Plain-Text Key-Value Database

A simple key-value store built from scratch using plain Node.js — no databases, no frameworks, no libraries. Just `fs`, a text file, and an in-memory hash index.

This is Project 1 of my **30 Projects Challenge** where I'm building web dev projects using only JavaScript and Node.js, with zero AI assistance for coding.

## What It Does

This program manages data in a plain text file (`data.txt`) through the command line. You never open the file manually — the program handles all reads and writes.

Under the hood, data is stored as an **append-only log** — every write appends a new line to the file in `key:value` format. Duplicate keys are allowed because the latest entry always wins.

When reading, the program builds an **in-memory hash index** (a JavaScript `Map`) by scanning the entire file once. Lookups are then instant — no need to scan the file line by line for every query.

## Usage

**Set a value:**
```bash
node store.js set name priyanka
node store.js set city vijayawada
node store.js set greeting hello world
```

**Get a value:**
```bash
node store.js get name
# → priyanka

node store.js get greeting
# → hello world
```

**Overwrite a value (just set it again):**
```bash
node store.js set name pri
node store.js get name
# → pri (latest write wins)
```

**Erase all data:**
```bash
node store.js erase
```

## How It Works

1. **Writing (set):** Appends `key:value` as a new line to `data.txt`. The file grows with every write — old values are never deleted or modified.

2. **Reading (get):** Reads the entire `data.txt`, splits it into lines, and loads every `key:value` pair into a `Map`. Since the Map overwrites duplicate keys, the last entry for any key is automatically the latest. Then it looks up the requested key in the Map.

3. **Erasing:** Overwrites `data.txt` with an empty string, wiping all data.

4. **File creation:** If `data.txt` doesn't exist, the program creates it automatically on first run.

## What's Inside data.txt

After a few `set` commands, the file looks like this:

```
name:priyanka
city:vijayawada
name:pri
```

Both `name:priyanka` and `name:pri` exist in the file. But when you `get name`, the program returns `pri` because it was written last. This is the **append-only log** pattern.

## What I Learned

- **Append-only logs** — the simplest form of a database is just a file you keep adding to. This is how storage engines like Bitcask work internally.
- **Hash indexes** — reading gets slow when the file grows because you scan every line. Building an in-memory Map (hash index) makes reads instant. This is the exact concept covered in DDIA Chapter 3.
- **Trade-offs** — the file grows forever (no compaction), and the entire index must fit in memory. Real databases solve these problems, but this is the foundation they build on.
- **Node.js fs module** — `readFileSync`, `writeFileSync`, `appendFileSync`, `existsSync` — the core file operations.
- **process.argv** — how to read command-line arguments in Node.js.

## Built With

- Node.js (no external dependencies)
- Neovim (no IDE)
- Zero AI assistance for coding

## Context

This project is inspired by the storage engine concepts in [Designing Data-Intensive Applications](https://dataintensive.net/) by Martin Kleppmann. The book walks through how databases work under the hood, starting from an append-only log with a hash index — which is exactly what this project implements.

Part of my journey to build 30 projects and deeply understand how systems work from first principles.

---

**Author:** Priyanka Pudi
**GitHub:** [@priyankaforu](https://github.com/priyankaforu)
**Website:** [priyankapudi.com](https://priyankapudi.com)
