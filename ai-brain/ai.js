const fs = require("fs-extra");
const { execSync } = require("child_process");
const path = require("path");

const input = process.argv.slice(2).join(" ").toLowerCase();
const ROOT = path.resolve(__dirname, "..");

function run(cmd, folder = ROOT) {
    execSync(cmd, { cwd: folder, stdio: "inherit" });
}

// ---------------- SMART PARSER ----------------
function detectType(text) {
    if (text.includes("login")) return "login";
    if (text.includes("birthday")) return "birthday";
    if (text.includes("portfolio")) return "portfolio";
    return "basic";
}

// ---------------- CREATE PROJECT ----------------
if (input.includes("create") || input.includes("make")) {

    const type = detectType(input);

    let folder = path.join(ROOT, `${type}-project`);
    fs.ensureDirSync(folder);

    let html = "";

    if (type === "birthday") {
        html = `
<h1>🎉 Happy Birthday 🎉</h1>
<p>Surprise page</p>
        `;
    }

    else if (type === "login") {
        html = `
<h1>Login Page</h1>
<input placeholder="Username"/>
<input placeholder="Password" type="password"/>
<button>Login</button>
        `;
    }

    else if (type === "portfolio") {
        html = `
<h1>My Portfolio</h1>
<p>Developer</p>
        `;
    }

    else {
        html = `<h1>My Project</h1>`;
    }

    fs.writeFileSync(path.join(folder, "index.html"), html.trim());

    console.log(`✅ Project created: ${type}`);
}

// ---------------- AUTO DEPLOY ----------------
else if (input.includes("deploy")) {
    try {
        console.log("🚀 Deploying...");

        run("git add .");

        try {
            run('git commit -m "auto deploy v2"');
        } catch {}

        run("git push");

        console.log("✅ Deployed");
    } catch (e) {
        console.log("❌ Deploy error:", e.message);
    }
}

// ---------------- OPEN VS CODE ----------------
else if (input.includes("open")) {
    try {
        console.log("💻 Opening VS Code...");
        run("code .");
    } catch (e) {
        console.log("❌ VS Code open failed");
    }
}

// ---------------- DEFAULT ----------------
else {
    console.log("❌ Command not understood");
    console.log("Try:");
    console.log('node ai.js "create login page"');
    console.log('node ai.js "create birthday page"');
    console.log('node ai.js "deploy project"');
    console.log('node ai.js "open project"');
}