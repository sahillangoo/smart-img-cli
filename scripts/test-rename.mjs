/** Assert the public rename helpers without contacting the local AI service. */
import assert from "node:assert/strict";
import path from "node:path";
import { FilenameTracker, createRenamedPath, toKebabCase } from "./rename.mjs";

assert.equal(toKebabCase("My Photo Image"), "my-photo-image");
assert.equal(toKebabCase("project_image_2024"), "project-image-2024");
assert.equal(toKebabCase("SomeFileName"), "some-file-name");
assert.equal(toKebabCase("multiple   spaces"), "multiple-spaces");

const input = path.join("input", "My Photo.jpg");
assert.equal(
	createRenamedPath(input, "output", "webp", {
		enabled: true,
		customName: null,
	}),
	path.join("output", "my-photo.webp"),
);
const custom = { enabled: true, customName: "project-image" };
assert.equal(
	createRenamedPath(input, "output", "webp", custom, 1),
	path.join("output", "project-image-1.webp"),
);
assert.equal(
	createRenamedPath(input, "output", "webp", custom, 42),
	path.join("output", "project-image-42.webp"),
);
assert.throws(
	() => createRenamedPath(input, "output", "webp", custom),
	/Index is required/,
);
assert.equal(
	createRenamedPath(input, "output", "webp", {
		enabled: false,
		customName: null,
	}),
	path.join("output", "My Photo.webp"),
);

const tracker = new FilenameTracker();
const desired = path.join("output", "my-photo.webp");
assert.equal(tracker.getUniquePath(desired), desired);
assert.equal(
	tracker.getUniquePath(desired),
	path.join("output", "my-photo-1.webp"),
);
assert.equal(
	tracker.getUniquePath(desired),
	path.join("output", "my-photo-2.webp"),
);
tracker.reset();
assert.equal(tracker.getUniquePath(desired), desired);

console.log("13 rename assertions passed.");
