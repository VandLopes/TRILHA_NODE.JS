const { exec } = require("child_process");
const os = require("os");

function getSystemInfo() {
  return new Promise((resolve, reject) => {
    const command = os.platform() === "win32" ? "systeminfo" : "uname -a";
    exec(command, (error, stdout, stderr) => {
      if (error) {
        reject(new Error(stderr || error.message));
        return;
      }
      resolve(stdout);
    });
  });
}

module.exports = { getSystemInfo };
