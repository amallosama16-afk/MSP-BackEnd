const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    // TODO 1: title         required, trimmed, 2 to 100 chars
    title: {
      type: String,
      required: true,
      trim: true,
      min: 2,
      max: 100
    },
    // TODO 2: author        required, trimmed, 2 to 80 chars
    author: {
      type: String,
      required: true,
      trim: true,
      min: 2,
      max: 80
    },
    // TODO 3: genre         required, enum ('Fiction', 'Non-Fiction', 'Science', 'Technology', 'History', 'Biography')
    genre: {
      type: String,
      required: true,
      enum: ['Fiction', 'Non-Fiction', 'Science', 'Technology', 'History', 'Biography']
    },
    // TODO 4: publishedYear number, 1000 to current year
    publishedYear: {
      type: Number,
      min: 1000,
      max: new Date().getFullYear()
    },
    // TODO 5: price         required, min 0
    price: {
      type: Number,
      required: true,
      min: 0
    },
    // TODO 6: available     boolean, default true
    available: {
      type: Boolean,
      default: true
    },
    // TODO 7: tags          optional array of strings
    tags:{
      type:[String],
      required:false
    }
  } /* TODO 8: add timestamps */,
  {
    timestamps: true
  }
  
);

module.exports = mongoose.model("Book", bookSchema);