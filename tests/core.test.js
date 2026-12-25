const test = require("node:test");
const assert = require("node:assert/strict");
const { normalize, rgb, luminance, contrast, improve } = require("../core.js");

test("normalizes hex and rejects invalid input", () => {
  assert.equal(normalize(" #abc "), "#AABBCC");
  assert.equal(normalize("a1b2c3"), "#A1B2C3");
  assert.equal(normalize("#zzzzzz"), null);
  assert.deepEqual(rgb("#1020FF"), [16, 32, 255]);
});
test("calculates WCAG contrast and symmetry", () => {
  assert.equal(luminance("#000000"), 0);
  assert.equal(luminance("#FFFFFF"), 1);
  assert.equal(contrast("#000000", "#FFFFFF"), 21);
  assert.equal(contrast("#123456", "#123456"), 1);
  assert.equal(contrast("#123456", "#ABCDEF"), contrast("#ABCDEF", "#123456"));
  assert.ok(Math.abs(contrast("#777777", "#FFFFFF") - 4.4781) < 0.001);
});
test("improves low contrast while preserving passing pairs", () => {
  assert.equal(improve("#000000", "#FFFFFF"), "#000000");
  for (const [fg, bg] of [["#888888","#FFFFFF"],["#999999","#999999"],["#8888AA","#222233"],["#777777","#777777"]]) {
    const adjusted = improve(fg, bg);
    assert.ok(contrast(adjusted, bg) >= 4.5, adjusted + " on " + bg);
  }
});
