const service = require("../services/user.service");

exports.createUser = async (req, res, next) => {
	try {
		// TODO: Create user and return 201 (without password)
		const data = req.body;
		const user = await service.createUser(data);
		return res.status(201).json({
			success: true,
			message: "User created successfully",
			data: user
		});

	} catch (err) {
		next(err);
	}
};

exports.getAll = async (req, res, next) => {
	try {
		// TODO: Retrieve all users and return 200
		const user = await service.getAllUsers();
		return res.status(200).json({
			success: true,
			message: "All users displayed",
			data: user
		});
	} catch (err) {
		next(err);
	}
};

exports.getOne = async (req, res, next) => {
	try {
		// TODO: Retrieve user by ID (404 if not found, 200 otherwise)
		const user = await service.getUserById(req.params.id);
		if (!user) {
			return res.status(404).json({
				success: false,
				message: "User not found",
			});
		}
		return res.status(200).json({
			success: true,
			message: "User retrived successfully",
			data: user,
		});

	} catch (err) {
		next(err);
	}
};

exports.updateUser = async (req, res, next) => {
	try {
		// TODO: Update user by ID (404 if not found, 200 otherwise)
		const data = req.body;
		const user = await service.updateUser(req.params.id, data);
		if (!user) {
			return res.status(404).json({
				success: false,
				message: "User not found",
			});
		}
		res.status(200).json({
			success: true,
			message: "User updated successfully",
			data: user
		});
	} catch (err) {
		next(err);
	}
};

exports.deleteUser = async (req, res, next) => {
	try {
		// TODO: Delete user by ID (404 if not found, 200/204 otherwise)
		const found = await service.deleteUser(req.params.id);
		if (!found) {
			return res.status(404).json({
				success: false,
				message: "User not found",
			});
		}
		res.status(200).json({
			success: true,
			message: "User deleted successfully",

		});
	} catch (err) {
		next(err);
	}
};
