(function () {
  'use strict';

  const BUFFER_VALUES = 'values.txt';
  const LOGGER_VALUES = 'log-values.txt';

  const fs = require('fs');

  function readValues() {
    try {
      const data = fs.readFileSync(BUFFER_VALUES, 'utf-8');
      return data.trim()
        .split('\n')
        .map(Number)
        .filter(Boolean);
    } catch (err) {
      return [];
    }
  }

  function clearValues() {
    try {
      if (fs.existsSync(BUFFER_VALUES)) {
        fs.unlinkSync(BUFFER_VALUES);
        fs.appendFileSync(LOGGER_VALUES, `---\n`);
        console.log(`${BUFFER_VALUES} deletado com sucesso.`);
      }
    } catch (err) {
      console.error('Failed to clear values:', err);
      return [];
    }
  }

  function saveValue(value) {
    try {
      fs.appendFileSync(BUFFER_VALUES, `${value}\n`);
      fs.appendFileSync(LOGGER_VALUES, `${value}\n`);
    } catch (err) {
      console.error('Failed to save value:', err);
    }
  }

  module.exports = {
    readValues,
    clearValues,
    saveValue
  };

}());