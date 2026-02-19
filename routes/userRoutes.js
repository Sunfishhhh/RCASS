router.get("/me", auth, getProfile);
router.put("/me", auth, updateProfile);
router.post("/favorites/:id", auth, toggleFavorite);

router.get("/me", auth, getProfile);
router.put("/me", auth, updateProfile);
router.post("/favorites/:id", auth, toggleFavorite);

module.exports = router;
