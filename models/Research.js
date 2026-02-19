const mongoose = require("mongoose");

const researchSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    abstract: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      enum: [
        "engineering",
        "environmental",
        "technology",
        "education",
        "health",
        "other",
      ],
      required: true,
    },

       keywords: [string],

    fileUrl: {
      type: String,
      required: true,
    },

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    isFlagged: {
  type: Boolean,
  default: false,
},

flagReason: {
  type: String,
},

title: String,
abstract: String,
category: String,
createdAt: {
  type: Date,
  default: Date.now,
},
isApproved: {
  type: Boolean,
  default: false,
},


    isApproved: {
      type: Boolean,
      default: false, // admin must approve
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Research", researchSchema);








const mongoose = require("mongoose");

const ResearchSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
  },

  fileUrl: {
    type: String, // local for now, cloud later
    required: true,
  },

  category: {
    type: String,
    enum: ["Engineering", "Environmental", "Technology", "Science", "Other"],
    required: true,
  },

  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  approved: {
    type: Boolean,
    default: true, // bot moderation later
  },

}, { timestamps: true });

module.exports = mongoose.model("Research", ResearchSchema);



ResearchSchema.index({
  title: "text",
  description: "text",
});


