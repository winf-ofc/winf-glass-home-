const fs = require('fs');
let content = fs.readFileSync('src/lib/documentSeeder.ts', 'utf-8');
const regex = /\{\s*title:\s*'DOCUMENTO 14:.*?\},/gs;
const matches = [...content.matchAll(regex)];
if (matches.length > 1) {
    let newContent = content;
    for (let i = 1; i < matches.length; i++) {
        newContent = newContent.replace(matches[i][0], '');
    }
    fs.writeFileSync('src/lib/documentSeeder.ts', newContent);
    console.log('Removed duplicates!');
} else {
    console.log('No duplicates found.');
}
