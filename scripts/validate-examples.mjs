import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(new URL("..", import.meta.url).pathname);
const exampleDir = join(root, "examples");

const requiredProfileKeys = [
  "schema_version",
  "entity",
  "canonical_sources",
  "claims",
  "source_policy",
  "freshness",
  "agent_action_policy"
];

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    throw new Error(`${path}: ${error.message}`);
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function validateProfile(path, data) {
  for (const key of requiredProfileKeys) {
    assert(Object.hasOwn(data, key), `${path}: missing required key "${key}"`);
  }

  assert(data.schema_version === "0.1.0", `${path}: schema_version must be 0.1.0`);
  assert(typeof data.entity?.name === "string", `${path}: entity.name must be a string`);
  assert(/^https?:\/\//.test(data.entity?.canonical_url || ""), `${path}: entity.canonical_url must be an HTTP URL`);
  assert(Array.isArray(data.canonical_sources) && data.canonical_sources.length > 0, `${path}: canonical_sources must not be empty`);
  assert(Array.isArray(data.claims), `${path}: claims must be an array`);
  assert(Array.isArray(data.agent_action_policy.allowed), `${path}: agent_action_policy.allowed must be an array`);
  assert(Array.isArray(data.agent_action_policy.requires_human_confirmation), `${path}: agent_action_policy.requires_human_confirmation must be an array`);
  assert(Array.isArray(data.agent_action_policy.forbidden), `${path}: agent_action_policy.forbidden must be an array`);
}

function validateGeneric(path, data) {
  assert(data && typeof data === "object" && !Array.isArray(data), `${path}: expected a JSON object`);
  assert(data.schema_version === "0.1.0", `${path}: schema_version must be 0.1.0`);
}

function validatePath(path) {
  const data = readJson(path);
  if (path.endsWith("company-profile.json")) {
    validateProfile(path, data);
  } else {
    validateGeneric(path, data);
  }
}

const inputs = process.argv.slice(2);
const files = inputs.length
  ? inputs.map((input) => resolve(process.cwd(), input))
  : readdirSync(exampleDir)
      .filter((name) => name.endsWith(".json"))
      .map((name) => join(exampleDir, name));

for (const file of files) validatePath(file);

console.log(`Validated ${files.length} example file${files.length === 1 ? "" : "s"}.`);
