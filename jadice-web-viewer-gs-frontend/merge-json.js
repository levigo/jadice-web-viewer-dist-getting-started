const fs = require("fs");
const mergePatch = require("json-merge-patch");

/**
 * Merges multiple JSON translation files for a specific language and writes the result to a file
 * @param {string} lang - Language code (e.g., 'de', 'en', 'fr', 'it')
 * @param {string[]} files - Array of directory paths containing translation files
 * @param {string} path - Output directory path where merged file will be written
 */
function writeMerged(lang, files, path) {
    const merged = files.map(file => {
        // Construct full file path by appending language code and .json extension
        // e.g., "src/assets/i18n/" + "de" + ".json" = "src/assets/i18n/de.json"
        const fileContents = fs.readFileSync(file + lang + ".json", "utf8");
        // Parse the JSON string content into a JavaScript object
        return JSON.parse(fileContents);
    })
    // Use reduce to merge all JSON objects into a single object
    // mergePatch.apply(a, b) merges object b into object a using JSON Merge Patch RFC 7396
    // This means properties in later files will overwrite properties in earlier files
    .reduce((a, b) => mergePatch.apply(a, b));

    // Write the merged object to the output file
    // Convert merged object back to JSON string and write to: path + lang + ".json"
    fs.writeFileSync(path + lang + ".json", JSON.stringify(merged));
}

// Define source directories containing translation files
// These are the base paths - the actual files will be {path}{lang}.json
// Order matters: a later source overwrites the values of an earlier one
const sourceFiles = [
    "node_modules/@levigo/jadice-web-viewer/assets/i18n/", // Library translations
    "./src/assets/int/i18n/"  // Labels of this application; edit these files
];

// Define the output directory where merged translation files will be written
// The output is generated: it must not be a source, otherwise values of an
// earlier run would overwrite changes in the sources
const distDist = "./src/assets/i18n/";

// Process each supported language by calling writeMerged function
// This will create merged translation files for each language:
// - ./src/assets/i18n/de.json (German)
writeMerged("de", sourceFiles, distDist);
// - ./src/assets/i18n/en.json (English)
writeMerged("en", sourceFiles, distDist);
// - ./src/assets/i18n/fr.json (French)
writeMerged("fr", sourceFiles, distDist);
// - ./src/assets/i18n/it.json (Italian)
writeMerged("it", sourceFiles, distDist);
