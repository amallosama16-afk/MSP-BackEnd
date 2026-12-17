const service = require("../services/book.service");

exports.createBook = async (req, res, next) => {
	// TODO: Create book and return 201
	try {
		const data = req.body;
		const book = await service.create(data);
		return res.status(201).json({
			success: true,
			message: 'Book created successfully',
			data: book
		});
	} catch (err) {
		next(err);
	}
};

exports.getAll = async (req, res, next) => {
	// TODO: Retrieve all books and return 200
	try {
		const book = await service.findAll();
		return res.status(200).json({
			success: true,
			message: 'All books displayed',
			data: book
		});
	} catch (err) {
		next(err);
	}

};

exports.getOne = async (req, res, next) => {
	try {
		const book = await service.findById(req.params.id);
		if (!book) {
			return res.status(404).json({
				success: false,
				message: "Book not found.",
			});
		}
		return res.status(200).json({
			success: true,
			message: "Book retrieved successfully.",
			data: book,
		});
	} catch (err) {
		next(err);
	}
};

exports.updateBook = async (req, res, next) => {
	// TODO: Update book by ID (404 if not found, 200 if updated)
	try {
		const data = req.body;
		const book = await service.update(req.params.id, data);
		if (!book) {
			return res.status(404).json({
				success: false,
				message: 'Book not found'
			})
		}
		res.status(200).json({
			success: true,
			message: 'Book updated successfully',
			data: book
		});

	} catch (err) {
		next(err);
	}

};

exports.deleteBook = async (req, res, next) => {
	// TODO: Delete book by ID (404 if not found, 200/204 if deleted)
	try {
		const found = await service.delete(req.params.id);
		if (!found) {
			return res.status(404).json({
				success: false,
				message: "Book not found",
			});
		}
		res.status(200).json({
			success: true,
			message: 'Book deleted successfully',
		});

	} catch (err) {
		next(err);
	}


};
