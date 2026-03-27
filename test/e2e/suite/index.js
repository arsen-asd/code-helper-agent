const path = require('path');
const Mocha = require('mocha');

async function run() {
  const mocha = new Mocha({
    ui: 'bdd',
    color: true,
    timeout: 30000
  });

  mocha.addFile(path.resolve(__dirname, 'commands.e2e.js'));

  return new Promise((resolve, reject) => {
    mocha.run((failures) => {
      if (failures > 0) {
        reject(new Error(`${failures} e2e test(s) failed.`));
        return;
      }
      resolve();
    });
  });
}

module.exports = {
  run
};
