

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {


favorites: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Research",
  },
],
about: {
  grade: String,
  section: String,
  phone: String,
  address: String,
},
profilePicture: String,


favorites: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Research",
  }
],

about: {
  grade: String,
  section: String,
  phone: String,
  address: String,
},

avatar: {
  type: String, // image URL (cloud later)
},


        

    // user roles
    
    fullName: {
        type: String,
        required: true,
        trim: true,
    },

    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
    },

    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },

    password: {
        type: String,
        required: true,
    },

    role: {
        type: String,
        enum: ["student", "admin", "guest"],
        default: "guest",
    },

    isEmailVerified: {
        type: Boolean,
        default: false,

    },

    isActive: {
        type: Boolean,
        default: true,
    },

    schoolEmail: {
        type: String,
        lowercase: true,
        trim: true,
    },

    graduationYear: {
        type: Number,
    },
},
    {
        timestamps: true,
    }
);





module.exports = mongoose.model("Use", userSchema);





    const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    enum: ["user", "admin", "moderator"],
    default: "user",
  },

  profilePicture: {
    type: String, // URL later (Cloudinary)
    default: "",
  },

  about: {
    grade: String,
    section: String,
    phone: String,
    address: String,
  },

  favorites: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Research",
    },
  ],
}, { timestamps: true });

module.exports = mongoose.model("User", UserSchema);
