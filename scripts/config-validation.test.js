import test from "node:test";
import assert from "node:assert/strict";
import { loadConfigs, validateConfigs } from "./config-validation.js";
import fs from "node:fs";
import { parseConfig } from "../src/utils/parseConfig.js";

// Preview-template tests run against the template's original sample papers,
// so they stay independent of the publications listed on this site.
const fixture = name => JSON.parse(fs.readFileSync(new URL(`./fixtures/${name}`, import.meta.url), "utf8"));
const anyAsset = () => true;
function loadSampleConfigs() {
  const config = loadConfigs();
  config["publications.json"] = fixture("sample-publications.json");
  config["publication-previews.json"] = fixture("sample-publication-previews.json");
  return config;
}

test("current configuration and asset references are valid", () => {
  assert.deepEqual(validateConfigs(loadConfigs()), []);
});
test("JSONC supports comments without corrupting strings", () => {
  const source = '{ // heading\n "url": "https://example.com/*keep*/", /* note */ "value": 1 }';
  assert.equal(parseConfig(source, "theme.jsonc", true).url, "https://example.com/*keep*/");
  assert.throws(() => parseConfig(source, "content.json"), /content.json:1:/);
  assert.throws(() => parseConfig('{"value":}', "broken.json"), /broken.json:1:/);
});
test("missing required fields report their file and location", () => {
  const config = loadConfigs();
  delete config["hero.json"].primaryLinks;
  assert.match(validateConfigs(config).join("\n"), /hero.json.*primaryLinks/);
});
test("duplicate publication IDs and unknown preview IDs are rejected", () => {
  const config = loadSampleConfigs();
  config["publications.json"][1].id = config["publications.json"][0].id;
  const errors = validateConfigs(config, anyAsset).join("\n");
  assert.match(errors, /duplicate ID/);
  assert.match(errors, /leaf: no publication/);
});
test("publications without custom previews are valid", () => {
  const config = loadConfigs();
  config["publication-previews.json"] = {};
  assert.deepEqual(validateConfigs(config), []);
});
test("missing assets and invalid chart values are rejected", () => {
  const config = loadSampleConfigs();
  config["publication-previews.json"]["dpc-vqa"].rows[0].value = "2";
  const errors = validateConfigs(config, () => false).join("\n");
  assert.match(errors, /asset not found/);
  assert.match(errors, /rows\/0\/value/);
});
test("layout-specific fields and unknown keys are checked", () => {
  const config = loadSampleConfigs();
  delete config["publication-previews.json"].leaf.ablationRows;
  assert.match(validateConfigs(config, anyAsset).join("\n"), /ablationRows: required/);
  config["education.json"].enable = true;
  assert.match(validateConfigs(config, anyAsset).join("\n"), /additionalProperty.*enable/);
});

test("fixed templates support minimal basic, narrative and legacy layout configs", () => {
  const config = loadSampleConfigs();
  const original = config["publication-previews.json"]["dpc-vqa"];
  config["publication-previews.json"]["dpc-vqa"] = { template: "basic", abstractExpanded: true };
  assert.deepEqual(validateConfigs(config, anyAsset), []);
  config["publication-previews.json"]["dpc-vqa"] = {
    template: "narrative", takeaway: original.takeaway, intro: original.intro,
    headline: original.headline, method: original.method, figure: original.figure,
    figureCaption: original.figureCaption, steps: original.steps,
    blendFigureBackground: false, labels: { idea: "Research question" },
  };
  assert.deepEqual(validateConfigs(config, anyAsset), []);
  delete config["publication-previews.json"]["dpc-vqa"].figure;
  assert.match(validateConfigs(config, anyAsset).join("\n"), /figure: required for narrative/);
  config["publication-previews.json"]["dpc-vqa"] = { ...original, layout: original.template };
  delete config["publication-previews.json"]["dpc-vqa"].template;
  assert.deepEqual(validateConfigs(config, anyAsset), []);
});
