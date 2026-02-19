const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const { protect } = require("../middleware/authMiddleware");
const {
  uploadResearch,
  getResearches,
} = require("../controllers/researchController");

const {
  getPendingResearch,
  approveResearch,
  rejectResearch,
} = require("../controllers/researchController");

const { searchResearch } = require("../controllers/researchController");




// Upload
router.post("/upload", protect, upload.single("file"), uploadResearch);



// List amd Filter
router.get("/", getResearches);

module.exports = router;




//huhu

router.post(
  "/upload",
  protect,
  allowRoles("student", "admin"),
  upload.single("file"),
  uploadResearch
);







// public
router.get("/", getResearches);

// student/admin upload
router.post(
  "/upload",
  protect,
  allowRoles("student", "admin"),
  uploadResearch
);

// admin approval
router.put(
  "/approve/:id",
  protect,
  allowRoles("admin"),
  approveResearch
);




const { getApprovedResearch } = require("../controllers/researchController");


router.get("/approved", getApprovedResearch);

const { downloadResearchFile } = require("../controllers/researchController");


router.get("/download/:id", downloadResearchFile);

router.get("/search", searchResearch);

module.exports = router;

const { adminOnly } = require("../middleware/roleMiddleware");

router.get("/pending", protect, adminOnly, getPendingResearch);
router.put("/approve/:id", protect, adminOnly, approveResearch);
router.delete("/reject/:id", protect, adminOnly, rejectResearch);



const {
  downloadResearch,
} = require("../controllers/researchController");

router.get("/", getApprovedResearch);
router.get("/download/:id", downloadResearch);


router.get("/search", searchResearch);


router.get("/search", searchResearch);




router.get("/pending", protect, isAdmin, getPendingResearch);
router.put("/approve/:id", protect, isAdmin, approveResearch);
router.delete("/reject/:id", protect, isAdmin, rejectResearch);


router.get("/flagged", protect, isAdmin, getFlaggedResearch);

router.get("/search", searchResearch);


const auth = require("../middleware/authMiddleware");

router.post(
  "/upload",
  auth,
  upload.single("file"),
  uploadResearch
);


module.exports = router;



const role = require("../middleware/roleMiddleware");



router.get(
  "/pending",
  auth,
  role("admin"),
  getPendingResearch
);

router.put(
  "/approve/:id",
  auth,
  role("admin"),
  approveResearch
);

router.delete(
  "/reject/:id",
  auth,
  role("admin"),
  rejectResearch
);







router.get("/public", getApprovedResearch);






router.get("/search", searchResearch);






router.get("/download/:id", auth, downloadResearchFile);



router.get(
  "/download/:id",
  auth,
  role("student"),
  downloadResearchFile
);


