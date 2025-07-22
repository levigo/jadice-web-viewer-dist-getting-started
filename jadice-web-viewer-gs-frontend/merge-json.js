const fs = require("fs");
const mergePatch = require("json-merge-patch");

function writeMerged(lang, files, path) {
    const merged = files.map(file => {
        const fileContents = fs.readFileSync(file + lang + ".json", "utf8");
        return JSON.parse(fileContents);
    }).reduce((a, b) => mergePatch.apply(a, b));
    fs.writeFileSync(path + lang + ".json", JSON.stringify(merged));
}

const filesLibrary = [
    "node_modules/@levigo/jadice-web-viewer/assets/i18n/",
    "./src/assets/int/i18n/"
];

const filesDist = [
    "./src/assets/i18n/"
];

const combinedFiles = [...filesLibrary, ...filesDist];
const distDist = "./src/assets/i18n/";
writeMerged("de", combinedFiles, distDist);
writeMerged("en", combinedFiles, distDist);
writeMerged("fr", combinedFiles, distDist);
writeMerged("it", combinedFiles, distDist);
