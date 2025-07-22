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
const filesLibrary = [
    "node_modules/@levigo/jadice-web-viewer/assets/i18n/", // Library translations
    "./src/assets/int/i18n/"  // Local internationalization source files
];

const filesDist = [
    "./src/assets/i18n/"
];

// Combine both file arrays into a single array
// Spread operator (...) flattens the arrays into one combined array
// Order matters: filesLibrary files will be processed first, then filesDist files
const combinedFiles = [...filesLibrary, ...filesDist];

// Define the output directory where merged translation files will be written
const distDist = "./src/assets/i18n/";

// Process each supported language by calling writeMerged function
// This will create merged translation files for each language:
// - ./src/assets/i18n/de.json (German)
writeMerged("de", combinedFiles, distDist);
// - ./src/assets/i18n/en.json (English)
writeMerged("en", combinedFiles, distDist);
// - ./src/assets/i18n/fr.json (French)
writeMerged("fr", combinedFiles, distDist);
// - ./src/assets/i18n/it.json (Italian)
writeMerged("it", combinedFiles, distDist);

// TROUBLESHOOTING: The script reads from "./src/assets/i18n/" (in filesDist)
// and writes to "./src/assets/i18n/" (distDist). This means:
// 1. On first run, it might fail if the output files don't exist yet
