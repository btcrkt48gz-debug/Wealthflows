const AdmZip = require("adm-zip");
const fs = require("fs");
const path = require("path");

const zipPath = "attached_assets/TheWealthflow-main_2_1766592472512.zip";
const extractPath = ".";

console.log(`Extracting ${zipPath}...`);

try {
  const zip = new AdmZip(zipPath);
  zip.extractAllTo(extractPath, true);
  console.log("Unzipped successfully");
} catch (e) {
  console.error("Failed to unzip:", e);
  process.exit(1);
}

// Check for the nested directory and move files
try {
  const entries = fs.readdirSync(extractPath);
  // Look for directory starting with TheWealthflow-main
  const projectDir = entries.find(e => e.startsWith("TheWealthflow-main") && fs.lstatSync(e).isDirectory());

  if (projectDir) {
    console.log(`Found project directory: ${projectDir}. Moving files to root...`);
    const source = path.join(extractPath, projectDir);
    const files = fs.readdirSync(source);
    
    files.forEach(file => {
      const srcFile = path.join(source, file);
      const destFile = path.join(extractPath, file);
      
      try {
        if (fs.existsSync(destFile)) {
          console.log(`Overwriting ${file}...`);
          fs.rmSync(destFile, { recursive: true, force: true });
        }
        fs.renameSync(srcFile, destFile);
      } catch (err) {
        console.error(`Error moving ${file}: ${err.message}`);
        // Fallback to copy+delete
        fs.cpSync(srcFile, destFile, { recursive: true });
        fs.rmSync(srcFile, { recursive: true, force: true });
      }
    });
    
    // Clean up empty directory
    fs.rmdirSync(source);
    console.log("Moved all files to root.");
  } else {
    console.log("No nested project directory found. Files are already in root (or structure is different).");
  }
} catch (err) {
  console.error("Error during file movement:", err);
  process.exit(1);
}
