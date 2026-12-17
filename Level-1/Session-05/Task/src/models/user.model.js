const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // TODO 1: name           required, trimmed, 2 to 50 chars
    name: {
      type: String,
      trim: true,
      required: true,
      min: 2,
      max: 50
    },
    // TODO 2: email          required, unique, lowercase, trimmed, valid email format
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/],
      trim: true
    },
    // TODO 3: password       required, min 8 chars, hidden from queries (select: false)
    password: {
      type: String,
      required: true,
      minLength: 8,
      select: false,

    },
    // TODO 4: age            optional, 13 to 120
    age: {
      type: Number,
      min: 11,
      max: 100
    },
    // TODO 5: role           enum ('member', 'librarian', 'admin'), default 'member'
    role: {
      type: String,
      enum: ['member', 'librarian', 'admin'],
      default: 'member'
    },
    // TODO 6: borrowedBooks  optional array of Book ObjectId references
    borrowedBooks: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book"
    }]
  } /* TODO 7: add timestamps */,
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);
