const test = require("node:test");
const assert = require("node:assert/strict");
const { icons, colors, defaults, validateBoards } = require("../core.js");

test("preset boards contain valid, independent tiles", () => {
  const boards = defaults();
  assert.deepEqual(validateBoards(boards), boards);
  assert.equal(boards.length, 3);
  for (const b of boards) for (const t of b.tiles) {
    assert.ok(Object.hasOwn(icons,t.icon));
    assert.ok(colors.includes(t.color));
    assert.ok(t.phrase && t.frase);
  }
  boards[0].tiles[0].en = "Changed";
  assert.equal(defaults()[0].tiles[0].en, "Water");
});
test("rejects malformed and untrusted backup data", () => {
  for (const data of [null, [], [{}], [{name:"Empty",tiles:[]}]] ) assert.throws(() => validateBoards(data));
  const boards = defaults();
  boards[0].tiles[0].icon = "__proto__";
  assert.throws(() => validateBoards(boards));
  boards[0].tiles[0].icon = "water";
  boards[0].tiles[0].color = "red;alert(1)";
  assert.throws(() => validateBoards(boards));
});
test("trims text and accepts optional translations", () => {
  const board = defaults()[0];
  board.name = "  Requests  ";
  delete board.tiles[0].es; delete board.tiles[0].frase;
  const result = validateBoards([board])[0];
  assert.equal(result.name,"Requests");
  assert.equal(result.tiles[0].frase,"");
});
