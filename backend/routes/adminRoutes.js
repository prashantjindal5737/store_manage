const router = require("express").Router();
const adminController = require("../controllers/adminController");
const auth = require("../middleware/auth");

router.use(auth(["ADMIN"]));

router.get("/dashboard", adminController.getDashboard);
router.get("/users", adminController.getUsers);
router.get("/stores", adminController.getStores);
router.post("/users", adminController.createUser);
router.post("/stores", adminController.createStore);

module.exports = router;

