const fs = require("fs-extra");
const { execSync } = require("child_process");

const args = process.argv.slice(2);
const command = args.join(" ").toLowerCase();

// ---------------- CREATE BIRTHDAY PAGE ----------------
if (command.includes("create birthday page")) {
    const folder = "birthday-project";

    fs.ensureDirSync(folder);

    const html = `
<!DOCTYPE html>
<html>
<head>
    <title>Birthday Surprise</title>
</head>
<body>
    <h1>🎉 Happy Birthday 🎉</h1>
    <p>This is your surprise page!</p>
</body>
</html>
`;

    fs.writeFileSync(`${folder}/index.html`, html.trim());

    console.log("✅ Birthday project created in folder:", folder);
}

// ---------------- CREATE SIMPLE WEBSITE ----------------
else if (command.includes("make website")) {
    const folder = "website-project";

    fs.ensureDirSync(folder);

    const html = `<h1>My Website</h1>`;

    fs.writeFileSync(`${folder}/index.html`, html);

    console.log("✅ Website created in folder:", folder);
}

// ---------------- DEPLOY (SAFE VERSION) ----------------
else if (command.includes("deploy")) {
    try {
        console.log("🚀 Deploying project...");

        // check if git exists
        try {
            execSync("git --version");
        } catch {
            console.log("❌ Git is not installed or not working");
            return;
        }

        execSync("git add .", { stdio: "inherit" });

        try {
            execSync('git commit -m "auto deploy from AI tool"', {
                stdio: "inherit"
            });
        } catch {
            console.log("⚠️ Nothing new to commit");
        }

        execSync("git push", { stdio: "inherit" });

        console.log("✅ Deployment successful!");
    } catch (err) {
        console.log("❌ Deploy failed:", err.message);
    }
}

// ---------------- DEFAULT ----------------
else {
    console.log("❌ Unknown command");
    console.log("Try:");
    console.log("node index.js create birthday page");
    console.log("node index.js make website");
    console.log("node index.js deploy");
}