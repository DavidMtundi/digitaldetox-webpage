import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");

// pauseward.com is still served by detoxifyblocker, so the workflow deploys there
// until the domain moves to digitaldetox-app. Everything else uses digitaldetox-app.
describe("Firebase project lock-in", () => {
  it("defaults the CLI to digitaldetox-app", () => {
    const rc = JSON.parse(readFileSync(join(root, ".firebaserc"), "utf8"));
    assert.equal(rc.projects.default, "digitaldetox-app");
    assert.equal(rc.projects.detoxifyblocker, undefined);

    const firebase = JSON.parse(readFileSync(join(root, "firebase.json"), "utf8"));
    // A fixed site would break the deploy to the other project.
    assert.equal(firebase.hosting.site, undefined);
    assert.equal(firebase.firestore, undefined);
  });

  it("deploys only to the two known projects, each with its own account", () => {
    const workflow = readFileSync(
      join(root, ".github/workflows/deploy-hosting.yml"),
      "utf8",
    );
    const deploys = [
      ...workflow.matchAll(
        /firebaseServiceAccount:\s*\$\{\{\s*secrets\.(\w+)\s*\}\}\s*projectId:\s*(\S+)/g,
      ),
    ].map(([, secret, project]) => [project, secret]);
    assert.deepEqual(deploys, [
      ["detoxifyblocker", "FIREBASE_SERVICE_ACCOUNT"],
      ["digitaldetox-app", "FIREBASE_SERVICE_ACCOUNT_DIGITALDETOX_APP"],
    ]);
    assert.equal(workflow.match(/projectId:/g)?.length, deploys.length);
  });
});
