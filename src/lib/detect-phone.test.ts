import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { detectPhone } from "./detect-phone";

const MAC =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15";

describe("detectPhone", () => {
  it("recognises an iPhone", () => {
    assert.equal(
      detectPhone("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1", 5),
      "ios",
    );
  });

  it("recognises the TikTok in-app browser on both phones", () => {
    assert.equal(detectPhone("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) musical_ly_38.0 BytedanceWebview", 5), "ios");
    assert.equal(detectPhone("Mozilla/5.0 (Linux; Android 14; TECNO KL5; wv) Chrome/130.0 Mobile Safari/537.36 trill_380", 5), "android");
  });

  it("recognises an Android phone", () => {
    assert.equal(detectPhone("Mozilla/5.0 (Linux; Android 15; Pixel 8) Chrome/130.0 Mobile Safari/537.36", 5), "android");
  });

  it("tells an iPad from a Mac by its touch screen", () => {
    assert.equal(detectPhone(MAC, 5), "ios");
    assert.equal(detectPhone(MAC, 0), null);
  });

  it("leaves TVs, computers and unknown browsers to choose", () => {
    assert.equal(detectPhone("Mozilla/5.0 (Linux; Android 12; BRAVIA 4K VH2) Chrome/110.0 Safari/537.36"), null);
    assert.equal(detectPhone("Mozilla/5.0 (Linux; Android 11; Android TV) Chrome/110.0 Safari/537.36"), null);
    assert.equal(detectPhone("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130.0 Safari/537.36", 10), null);
    assert.equal(detectPhone("Mozilla/5.0 (X11; Linux x86_64) Chrome/130.0 Safari/537.36"), null);
    assert.equal(detectPhone(""), null);
  });
});
