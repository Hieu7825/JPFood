const router = require("express").Router();
const ctrl = require("../controllers/menu.controller");
const { protect, restrictTo } = require("../middleware/auth.middleware");

const ownerOrAdmin = [protect, restrictTo("store_owner", "admin")];

router.get("/restaurant/:id", ctrl.getMenuByRestaurant);
router.post("/", ...ownerOrAdmin, ctrl.createMenuItem);
router.put("/:id", ...ownerOrAdmin, ctrl.updateMenuItem);
router.delete("/:id", ...ownerOrAdmin, ctrl.deleteMenuItem);

module.exports = router;
