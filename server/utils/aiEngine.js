// const { spawn } = require('child_process');
// const path = require('path');

// const calculateRisk = (input) => {
//   return new Promise((resolve, reject) => {
//     const py = spawn('python', [path.join(__dirname, '../ml_engine/predict.py'), JSON.stringify(input)]);
//     let data = '';
//     py.stdout.on('data', (d) => data += d);
//     py.on('close', () => {
//         try { resolve(JSON.parse(data)); } 
//         catch (e) { reject("AI Parse Error"); }
//     });
//   });
// };
// module.exports = { calculateRisk };

const { spawn } = require('child_process');
const path = require('path');

const calculateRisk = (userInput) => {
  return new Promise((resolve, reject) => {
    
    const pythonScriptPath = path.join(__dirname, '../ml_engine/predict.py');
    const dataString = JSON.stringify(userInput);

    console.log("👉 Node is trying to run Python at:", pythonScriptPath); // DEBUG LOG

    // TRY 'python' first. If you are on Mac/Linux, you might need to change this string to 'python3'
    // If you are on Windows and installed Python via Store, it might be 'python' or 'py'
    const command = 'python'; 

    const pythonProcess = spawn(command, [pythonScriptPath, dataString]);

    let resultData = '';
    let errorData = '';

    // Listen for data from Python
    pythonProcess.stdout.on('data', (data) => {
      resultData += data.toString();
    });

    // Listen for Python errors (syntax errors, missing libraries)
    pythonProcess.stderr.on('data', (data) => {
      errorData += data.toString();
      console.error(`⚠️ Python Inner Error: ${data}`); // DEBUG LOG
    });

    // Listen for SYSTEM errors (e.g., Python not installed, command not found)
    pythonProcess.on('error', (err) => {
      console.error("❌ FAILED TO SPAWN PYTHON:", err); // DEBUG LOG
      reject("System could not start Python. Check if python is installed and in PATH.");
    });

    pythonProcess.on('close', (code) => {
      if (code !== 0) {
        console.error(`❌ Python process exited with code ${code}`);
        console.error(`Error details: ${errorData}`);
        reject(`Python script crashed. Code: ${code}`);
      } else {
        try {
          console.log("✅ Python output received:", resultData); // DEBUG LOG
          const jsonResult = JSON.parse(resultData);
          resolve(jsonResult);
        } catch (e) {
          console.error("❌ JSON Parse Error. Python returned:", resultData);
          reject("Failed to parse Python response");
        }
      }
    });
  });
};

module.exports = { calculateRisk };