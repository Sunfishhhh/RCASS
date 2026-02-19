

//upload control

const Research = require("../models/Research");
const { scanContent } = require("../utils/contentModerator");
const path = require("path");
const fs = require("fs");









exports.uploadResearch = async (req, res) => {
  try {
    const { title, abstract, category } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "File is required" });
    }

    const research = await Research.create({
      title,
      abstract,
      category,
      fileUrl: req.file.path,
      uploadedBy: req.user._id,
      isApproved: false,
    });

    res.status(201).json({
      message: "Research uploaded. Awaiting admin approval.",
      research,
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ message: "Upload failed" });
  }

  const scanResult = scanContent(
  `${title} ${abstract}`
);

const research = new Research({
  title,
  abstract,
  category,
  fileUrl,
  uploadedBy: req.user.id,
  isApproved: false,
  isFlagged: scanResult.flagged,
  flagReason: scanResult.reason,
});

};

const Research = require("../models/Research");




const { getAllResearch } = require("../controllers/researchController");

router.get("/", getAllResearch);




const path = require("path");
const Research = require("../models/Research");











// Get approved research list
exports.getApprovedResearch = async (req, res) => {
  try {
    const research = await Research.find({ isApproved: true })
      .populate("uploadedBy", "fullName username")
      .sort({ createdAt: -1 });

    res.json(research);
  } catch (error) {
    console.error("Fetch approved error:", error);
    res.status(500).json({ message: "Failed to fetch research" });
  }
};












// Download research file
exports.downloadResearch = async (req, res) => {
  try {
    const { id } = req.params;

    const research = await Research.findOne({
      _id: id,
      isApproved: true,
    });

    if (!research) {
      return res.status(404).json({ message: "Research not found" });
    }

    res.download(path.resolve(research.filePath));
  } catch (error) {
    console.error("Download error:", error);
    res.status(500).json({ message: "Download failed" });
  }
};








exports.getAllResearch = async (req, res) => {
  try {
    const { category, sort } = req.query;

    let filter = { isApproved: true };

    if (category) {
      filter.category = category;
    }

    let query = Research.find(filter).populate(
      "uploadedBy",
      "fullName username role"
    );

    // sort = newest | oldest
    if (sort === "oldest") {
      query = query.sort({ createdAt: 1 });
    } else {
      query = query.sort({ createdAt: -1 });
    }

    const researches = await query;

    res.json(researches);
  } catch (error) {
    console.error("Fetch research error:", error);
    res.status(500).json({ message: "Failed to fetch researches" });
  }
};








const Research = require("../models/Research");

exports.uploadResearch = async (req, res) => {
  try {
    const { title, abstract, category } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "File required" });
    }

    const research = new Research({
      title,
      abstract,
      category,
      filePath: req.file.path,
      uploadedBy: req.user.id,
    });

    await research.save();

    res.status(201).json({
      message: "Research uploaded and pending approval",
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ message: "Upload failed" });
  }
};









 
exports.uploadResearch = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !category || !req.file) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const research = await Research.create({
      title,
      description,
      category,
      fileUrl: `/uploads/${req.file.filename}`,
      uploadedBy: req.user.id,
    });

    res.status(201).json({
      message: "Research uploaded successfully",
      research,
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ message: "Server error during upload" });
  }
};










const Research = require("../models/Research");














exports.getResearches = async (req, res) => {
  try {
    const { search, category, from, to } = req.query;

    let query = {
      isApproved: true, // only approved visible
    };

    // keyword search (title + abstract)
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { abstract: { $regex: search, $options: "i" } },
      ];
    }

    // category filter
    if (category) {
      query.category = category;
    }

    // date filter
    if (from || to) {
      query.createdAt = {};
      if (from) query.createdAt.$gte = new Date(from);
      if (to) query.createdAt.$lte = new Date(to);
    }

    const researches = await Research.find(query)
      .populate("uploadedBy", "fullName role")
      .sort({ createdAt: -1 });

    res.json(researches);
  } catch (error) {
    console.error("Research fetch error:", error);
    res.status(500).json({ message: "Failed to fetch researches" });
  }
};


















//approval control

exports.approveResearch = async (req, res) => {
  try {
    const { id } = req.params;

    const research = await Research.findById(id);

    if (!research) {
      return res.status(404).json({ message: "Research not found" });
    }

    research.isApproved = true;
    await research.save();

    res.json({ message: "Research approved" });
  } catch (error) {
    console.error("Approval error:", error);
    res.status(500).json({ message: "Approval failed" });
  }
};










exports.rejectResearch = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    if (!reason) {
      return res.status(400).json({
        message: "Rejection reason is required",
      });
    }

    const research = await Research.findById(id);

    if (!research) {
      return res.status(404).json({ message: "Research not found" });
    }

    research.status = "rejected";
    research.reviewedBy = req.user.id;
    research.rejectionReason = reason;

    await research.save();

    res.json({
      message: "Research rejected",
    });
  } catch (error) {
    console.error("Reject error:", error);
    res.status(500).json({
      message: "Server error during rejection",
    });
  }
};












exports.getApprovedResearch = async (req, res) => {
  try {
    const researchList = await Research.find({ status: "approved" })
      .populate("uploadedBy", "fullName username role")
      .sort({ createdAt: -1 });

    res.json(researchList);
  } catch (error) {
    console.error("Fetch approved research error:", error);
    res.status(500).json({
      message: "Server error fetching research",
    });
  }
};













exports.downloadResearchFile = async (req, res) => {
  try {
    const { id } = req.params;

    const research = await Research.findById(id);

    if (!research) {
      return res.status(404).json({ message: "Research not found" });
    }

   
    if (research.status !== "approved") {
      return res.status(403).json({
        message: "File not available for download",
      });
    }

    const filePath = path.resolve(research.filePath);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        message: "File not found on server",
      });
    }

    res.download(filePath);
  } catch (error) {
    console.error("Download error:", error);
    res.status(500).json({
      message: "Server error during download",
    });
  }
};








exports.searchResearch = async (req, res) => {
  try {
    const { query, category, from, to } = req.query;

    const filter = { status: "approved" };

    // Text search (title)
    if (query) {
      filter.title = { $regex: query, $options: "i" };
    }

    // Category filter
    if (category) {
      filter.category = category;
    }

    // Date filter
    if (from || to) {
      filter.createdAt = {};
      if (from) filter.createdAt.$gte = new Date(from);
      if (to) filter.createdAt.$lte = new Date(to);
    }

    const results = await Research.find(filter)
      .populate("uploadedBy", "fullName username")
      .sort({ createdAt: -1 });

    res.json(results);
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({
      message: "Server error during search",
    });
  }
};














exports.getPendingResearch = async (req, res) => {
  try {
    const pending = await Research.find({ isApproved: false })
      .populate("uploadedBy", "fullName username role")
      .sort({ createdAt: -1 });

    res.json(pending);
  } catch (error) {
    console.error("Fetch pending error:", error);
    res.status(500).json({ message: "Failed to fetch pending research" });
  }
};























exports.getPendingResearch = async (req, res) => {
  try {
    const pending = await Research.find({ isApproved: false })
      .populate("uploadedBy", "username email");

    res.json(pending);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch pending research" });
  }
};










exports.approveResearch = async (req, res) => {
  try {
    const { id } = req.params;

    await Research.findByIdAndUpdate(id, { isApproved: true });

    res.json({ message: "Research approved" });
  } catch (error) {
    res.status(500).json({ message: "Approval failed" });
  }
};









exports.rejectResearch = async (req, res) => {
  try {
    const { id } = req.params;

    await Research.findByIdAndDelete(id);

    res.json({ message: "Research rejected and removed" });
  } catch (error) {
    res.status(500).json({ message: "Rejection failed" });
  }
};










exports.approveResearch = async (req, res) => {
  try {
    const { id } = req.params;

    const research = await Research.findById(id);
    if (!research) {
      return res.status(404).json({ message: "Research not found" });
    }

    research.isApproved = true;
    await research.save();

    res.json({ message: "Research approved successfully" });
  } catch (error) {
    console.error("Approve error:", error);
    res.status(500).json({ message: "Approval failed" });
  }
};














exports.rejectResearch = async (req, res) => {
  try {
    const { id } = req.params;

    await Research.findByIdAndDelete(id);

    res.json({ message: "Research rejected and deleted" });
  } catch (error) {
    console.error("Reject error:", error);
    res.status(500).json({ message: "Rejection failed" });
  }
};















exports.searchResearch = async (req, res) => {
  try {
    const { q, category, sort } = req.query;

    let filter = { isApproved: true };

    // Search by title
    if (q) {
      filter.title = { $regex: q, $options: "i" };
    }

    // Filter by category
    if (category) {
      filter.category = category;
    }

    let query = Research.find(filter);


    


    const results = await Research.find(query).sort(sortOption);







    res.json(results);
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Search failed" });
  }
};














// Get all pending research (ADMIN)
exports.getPendingResearch = async (req, res) => {
  try {
    const pending = await Research.find({ isApproved: false })
      .populate("uploadedBy", "fullName email")
      .sort({ createdAt: -1 });

    res.json(pending);
  } catch (error) {
    console.error("Pending fetch error:", error);
    res.status(500).json({ message: "Failed to fetch pending research" });
  }
};







// Approve research (ADMIN)
exports.approveResearch = async (req, res) => {
  try {
    const { id } = req.params;

    await Research.findByIdAndUpdate(id, {
      isApproved: true,
    });

    res.json({ message: "Research approved" });
  } catch (error) {
    console.error("Approve error:", error);
    res.status(500).json({ message: "Approval failed" });
  }
};








// Reject research (ADMIN)
exports.rejectResearch = async (req, res) => {
  try {
    const { id } = req.params;

    await Research.findByIdAndDelete(id);

    res.json({ message: "Research rejected and removed" });
  } catch (error) {
    console.error("Reject error:", error);
    res.status(500).json({ message: "Rejection failed" });
  }
};










exports.getFlaggedResearch = async (req, res) => {
  try {
    const flagged = await Research.find({ isFlagged: true })
      .populate("uploadedBy", "fullName email");

    res.json(flagged);
  } catch (error) {
    res.status(500).json({ message: "Failed to load flagged research" });
  }
};


const { scanResearchContent } = require("../utils/ContentScanner");

const scanResult = await scanResearchContent(newResearch);

newResearch.status = scanResult.status;
newResearch.scanNote = scanResult.reason;

await newResearch.save();
 














exports.searchResearch = async (req, res) => {
  try {
    const { q, category, sort } = req.query;

    let query = { isApproved: true };

    // Text search
    if (q) {
      query.$or = [
        { title: { $regex: q, $options: "i" } },
        { abstract: { $regex: q, $options: "i" } },
      ];
    }

    // Category filter
    if (category) {
      query.category = category;
    }

    let sortOption = { createdAt: -1 }; // newest first

    if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    }

    const results = await Research.find(query).sort(sortOption);

    res.json(results);
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Search failed" });
  }
};







exports.getApprovedResearch = async (req, res) => {
  try {
    const research = await Research.find({ isApproved: true })
      .populate("uploadedBy", "username");

    res.json(research);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch research" });
  }
};







exports.searchResearch = async (req, res) => {
  try {
    const { q, category, sort } = req.query;

    let query = { isApproved: true };

    if (q) {
      query.title = { $regex: q, $options: "i" };
    }

    if (category) {
      query.category = category;
    }

    let researchQuery = Research.find(query);

    if (sort === "newest") {
      researchQuery = researchQuery.sort({ createdAt: -1 });
    }

    if (sort === "oldest") {
      researchQuery = researchQuery.sort({ createdAt: 1 });
    }

    const results = await researchQuery.populate(
      "uploadedBy",
      "username"
    );

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: "Search failed" });
  }
};












const path = require("path");
const fs = require("fs");

exports.downloadResearchFile = async (req, res) => {
  try {
    const { id } = req.params;

    const research = await Research.findById(id);

    if (!research || !research.isApproved) {
      return res.status(404).json({ message: "File not available" });
    }

    const filePath = path.resolve(research.filePath);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: "File missing on server" });
    }

    res.download(filePath);
  } catch (error) {
    console.error("Download error:", error);
    res.status(500).json({ message: "File download failed" });
  }
};
















const Research = require("../models/Research");

// UPLOAD RESEARCH
exports.uploadResearch = async (req, res) => {
  try {
    const research = await Research.create({
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      fileUrl: req.file.path,
      uploadedBy: req.user.id,
    });

    res.status(201).json(research);
  } catch (error) {
    res.status(500).json({ message: "Upload failed" });
  }
};

// GET ALL RESEARCH (with filters)
exports.getResearch = async (req, res) => {
  const filter = {};

  if (req.query.category) {
    filter.category = req.query.category;
  }

  if (req.query.date) {
    filter.createdAt = { $gte: new Date(req.query.date) };
  }

  const research = await Research.find(filter)
    .populate("uploadedBy", "username")
    .sort({ createdAt: -1 });

  res.json(research);
};







exports.getResearch = async (req, res) => {
  try {
    const { q, category, fromDate, author } = req.query;
    const filter = { approved: true };

    // Category filter
    if (category) {
      filter.category = category;
    }

    // Date filter
    if (fromDate) {
      filter.createdAt = { $gte: new Date(fromDate) };
    }

    // Author filter
    if (author) {
      filter.uploadedBy = author;
    }

    let research;

    // Text search
    if (q) {
      research = await Research.find(
        { $text: { $search: q }, ...filter },
        { score: { $meta: "textScore" } }
      )
        .sort({ score: { $meta: "textScore" } })
        .populate("uploadedBy", "username");
    } else {
      research = await Research.find(filter)
        .populate("uploadedBy", "username")
        .sort({ createdAt: -1 });
    }

    res.json(research);
  } catch (error) {
    res.status(500).json({ message: "Search failed" });
  }
};
