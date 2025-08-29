const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body;

    if (!Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        message: "Invalid input. 'data' must be an array.",
      });
    }

    const even = [];
    const odd = [];
    const alpha = [];
    const spChar = [];

    let sum = 0;
    let alphaConcat = "";

    data.forEach((item) => {
      if (/^-?\d+$/.test(item)) {
        // It’s a number (string of digits, possibly negative)
        const num = parseInt(item, 10);
        if (num % 2 === 0) {
          even.push(item.toString());
        } else {
          odd.push(item.toString());
        }
        sum += num;
      } else if (/^[a-zA-Z]+$/.test(item)) {
        alpha.push(item.toUpperCase());
        alphaConcat += item;
      } else {
        spChar.push(item);
      }
    });

    const reversed = alphaConcat.split("").reverse();
    let concatString = "";
    reversed.forEach((ch, idx) => {
      concatString += idx % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase();
    });

    res.status(200).json({
      is_success: true,
      user_id: "b_r_swayam_prakash_17012005",
      email: "swayamprakash05@gmail.com",
      roll_number: "22brs1176",
      odd_numbers: odd,
      even_numbers: even,
      alphabets: alpha,
      special_characters: spChar,
      sum: sum.toString(),
      concat_string: concatString,
    });
  } catch (error) {
    res.status(500).json({
      is_success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

module.exports = app;
