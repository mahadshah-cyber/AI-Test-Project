const fs = require("fs-extra");
const { execSync } = require("child_process");
const path = require("path");

const input = process.argv.slice(2).join(" ").toLowerCase();

const ROOT = path.resolve(__dirname, ".."); // AI-Test-Project root

function run(cmd, folder = ROOT) {
    execSync(cmd, { cwd: folder, stdio: "inherit" });
}

// ---------------- CREATE BIRTHDAY WEBSITE ----------------
if (input.includes("birthday")) {
    const folder = path.join(ROOT, "birthday-project");

    fs.ensureDirSync(folder);

    fs.writeFileSync(
        path.join(folder, "index.html"),
        `
<!DOCTYPE html>
<html>
<head><title>Birthday</title></head>
<body>
<h1>🎉 Happy Birthday 🎉</h1>
</body>
</html>
        `.trim()
    );

    console.log("✅ Birthday website created");
}

// ---------------- CREATE WEBSITE ----------------
else if (input.includes("website")) {
    const folder = path.join(ROOT, "website-project");

    fs.ensureDirSync(folder);

    fs.writeFileSync(
        path.join(folder, "index.html"),
        `<h1>My Website</h1>`
    );

    console.log("✅ Website created");
}

// ---------------- AUTO DEPLOY ANY PROJECT ----------------
else if (input.includes("deploy")) {

    try {
        console.log("🚀 Auto deploying...");

        run("git add .");

        try {
            run('git commit -m "auto deploy from AI system"');
        } catch (e) {
            console.log("⚠️ Nothing to commit");
        }

        run("git push");

        console.log("✅ Deployment complete");
    } catch (err) {
        console.log("❌ Deploy failed:", err.message);
    }
}

// ---------------- DEFAULT ----------------
else {
    console.log("❌ Command not recognized");
    console.log("Try:");
    console.log('node ai.js "make birthday website"');
    console.log('node ai.js "deploy project"');
}