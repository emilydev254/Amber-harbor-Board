# Amber harbor Board

```sh
node index.js add "Check harbor lights"
node index.js add "Paint the board"
node index.js done 1
node index.js list
node test.js
```

A small local task board for Node.js 18+. No packages or setup required.

Tasks live in `amber-board.json` in the current working directory. IDs stay unchanged when tasks are completed. Running without arguments lists the board. Invalid commands or board data exit with an error.

The module also exports `addTask`, `completeTask`, and `renderBoard`. Task updates return new arrays without changing their input. Tests run entirely in memory, with no clock, randomness, or file writes.

Storage is intended for one process at a time; writes are not transactional. Back up the JSON file if the tasks matter.

Developer: Ardian Griffin (Serang). Repository: `Amber-harbor-Board`.
