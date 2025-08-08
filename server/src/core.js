(function () {
  'use strict';

  const db = require("./database");

  function readValues() {
    const values = db.readValues();
    console.log(values);
    values.reverse();
    return values;
  }

  function clearValues() {
    db.clearValues();
  }

  function run(max, min, size, saving) {
    const values = saving ? db.readValues() : [];
    let lastValues = [];
    while (lastValues.length < size) {
      const val = Math.floor(Math.random() * (max - min + 1)) + min;
      if (!values.includes(val) && !lastValues.includes(val)) {
        lastValues.push(val);
      }
    }
    if (saving) {
      lastValues.forEach(db.saveValue);
    }
    return lastValues;
  }

  module.exports = {
    readValues,
    clearValues,
    run
  };

}());