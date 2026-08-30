let mongoose = require('mongoose')
const { PRODUCT_CATEGORIES, CATEGORY_RENAME_MAP } = require('../helpers/productCategories')

let Schema = mongoose.Schema

let CategorySchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    // Fixed section this product belongs to (UI: "category")
    category: {
      type: String,
      enum: PRODUCT_CATEGORIES.concat(Object.keys(CATEGORY_RENAME_MAP)),
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

CategorySchema.index({ category: 1, title: 1 })

module.exports = mongoose.model('Category', CategorySchema)
