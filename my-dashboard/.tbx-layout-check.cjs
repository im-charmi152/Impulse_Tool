const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");

const pagePath = "c:/Users/insang01/RADIUS/Impulse_Tool/my-dashboard/src/pages/TbxTableDetailsPage.jsx";
const source = fs.readFileSync(pagePath, "utf8");
const start = source.indexOf("function getActualColumns(");
const end = source.indexOf("\n}", start) + 2;
const helperSource = source
  .slice(start, end)
  .replace("function getActualColumns", "function");
const getActualColumns = vm.runInThisContext(`(${helperSource})`);

const singleRows = [{ VALUE: "first" }, { VALUE: null }, { VALUE: "third" }];
const multipleRows = [{ ID: 1, NAME: "A" }, { ID: 2, NAME: "B" }];

assert.deepEqual(getActualColumns(["VALUE"], singleRows), ["VALUE"]);
assert.deepEqual(getActualColumns(["ID", "NAME"], multipleRows), ["ID", "NAME"]);
assert.deepEqual(getActualColumns(["VALUE"], []), ["VALUE"]);
assert.deepEqual(getActualColumns([], []), []);

console.log("Column detection passed: single-column rows, multi-column rows, empty result metadata, and null values.");
