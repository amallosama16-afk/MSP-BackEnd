const router = require("express").Router();
const controller = require("../controllers/user.controller");
const { validateId } = require("../middleware/error.middleware");

router.post("/", controller.createUser);
router.get("/", controller.getAll);

router.get("/:id", validateId, controller.getOne);
router.patch("/:id", validateId, controller.updateUser);
router.delete("/:id", validateId, controller.deleteUser);

module.exports = router;