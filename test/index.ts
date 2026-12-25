import { assert } from "chai";
import {
  type AustralianState,
  getStateByPostcode,
  getStatesByPostcode,
  type PostcodeLookupResult,
} from "../src/index";

describe("getStateByPostcode", () => {
  const unambiguousCases: Array<[string, AustralianState]> = [
    // ACT
    ["0200", "ACT"],
    ["2600", "ACT"],
    ["2609", "ACT"],
    ["2900", "ACT"],
    ["2920", "ACT"], // not in bundled dataset, covered by range fallback

    // NSW
    ["1000", "NSW"], // range fallback
    ["2000", "NSW"],
    ["2060", "NSW"],
    ["2619", "NSW"],
    ["2899", "NSW"],
    ["2921", "NSW"], // range fallback

    // NT
    ["0800", "NT"],
    ["0832", "NT"],
    ["0999", "NT"], // range fallback

    // VIC
    ["3000", "VIC"],
    ["3550", "VIC"],
    ["3999", "VIC"], // range fallback
    ["8000", "VIC"], // range fallback

    // QLD
    ["4000", "QLD"],
    ["4870", "QLD"],
    ["4999", "QLD"], // range fallback
    ["9000", "QLD"], // range fallback

    // SA
    ["5000", "SA"],
    ["5799", "SA"], // range fallback

    // WA
    ["6000", "WA"],
    ["6530", "WA"],
    ["6797", "WA"], // range fallback

    // TAS
    ["7000", "TAS"],
    ["7250", "TAS"],
    ["7999", "TAS"], // range fallback
  ];

  for (const [postcode, expected] of unambiguousCases) {
    it(`returns ${expected} for ${postcode}`, () => {
      assert.equal(getStateByPostcode(postcode), expected);
    });
  }

  it("trims surrounding whitespace", () => {
    assert.equal(getStateByPostcode(" 3000 "), "VIC");
  });

  it("returns Unknown Postcode for invalid input", () => {
    const invalidInputs = [
      "",
      " ",
      "300",
      "30000",
      "3e00",
      "ABCD",
      "VIC",
      "0000",
      "0199",
      "0300",
      "0799",
    ];

    for (const input of invalidInputs) {
      assert.equal(
        getStateByPostcode(input),
        "Unknown Postcode",
        `expected "${input}" to be unknown`,
      );
    }
  });

  it("returns Unknown Postcode for ambiguous multi-state postcodes", () => {
    const ambiguous = [
      "0872",
      "2406",
      "2540",
      "2611",
      "2618",
      "2620",
      "3644",
      "3691",
      "3707",
      "4375",
      "4377",
      "4380",
      "4383",
      "4385",
      "4825",
    ];

    for (const postcode of ambiguous) {
      assert.equal(
        getStateByPostcode(postcode),
        "Unknown Postcode",
        `expected ${postcode} to be ambiguous`,
      );
    }
  });
});

describe("getStatesByPostcode", () => {
  it("returns a single state for unambiguous postcodes", () => {
    assert.deepEqual(getStatesByPostcode("3000"), ["VIC"]);
    assert.deepEqual(getStatesByPostcode("2000"), ["NSW"]);
    assert.deepEqual(getStatesByPostcode("0800"), ["NT"]);
  });

  it("returns all states for multi-state border postcodes", () => {
    assert.deepEqual(getStatesByPostcode("0872"), ["NT", "SA", "WA"]);
    assert.deepEqual(getStatesByPostcode("2611"), ["ACT", "NSW"]);
    assert.deepEqual(getStatesByPostcode("2618"), ["ACT", "NSW"]);
    assert.deepEqual(getStatesByPostcode("2406"), ["NSW", "QLD"]);
    assert.deepEqual(getStatesByPostcode("4825"), ["NT", "QLD"]);
    assert.deepEqual(getStatesByPostcode("4375"), ["NSW", "QLD"]);
    assert.deepEqual(getStatesByPostcode("3691"), ["NSW", "VIC"]);
  });

  it("returns an empty array for invalid or unknown postcodes", () => {
    assert.deepEqual(getStatesByPostcode(""), []);
    assert.deepEqual(getStatesByPostcode("300"), []);
    assert.deepEqual(getStatesByPostcode("ABCD"), []);
    assert.deepEqual(getStatesByPostcode("0000"), []);
  });

  it("falls back to range mapping when postcode is missing from dataset", () => {
    // 2920 is a valid ACT postcode not present in the bundled dataset
    assert.deepEqual(getStatesByPostcode("2920"), ["ACT"]);
    assert.deepEqual(getStatesByPostcode("8000"), ["VIC"]);
  });

  it("exposes usable type exports", () => {
    const state: AustralianState = "VIC";
    const result: PostcodeLookupResult = getStateByPostcode("3000");
    const states: AustralianState[] = getStatesByPostcode("3000");
    assert.equal(state, result);
    assert.deepEqual(states, ["VIC"]);
  });
});
