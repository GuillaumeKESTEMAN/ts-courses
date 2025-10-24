/**
 * Contrôleur des articles
 * Gère les requêtes HTTP pour les opérations CRUD sur les articles
 */

const articleService = require('../services/articleService');

/**
 * Récupère tous les articles
 * @route GET /api/articles
 */
exports.getAllArticles = (req, res, next) => {
	try {
		const articles = articleService.getAllArticles();
		res.json({
			success: true,
			count: articles.length,
			data: articles,
		});
	} catch (error) {
		next(error);
	}
};

/**
 * Récupère un article par son ID
 * @route GET /api/articles/:id
 */
exports.getArticleById = (req, res, next) => {
	try {
		const id = parseInt(req.params.id);

		if (isNaN(id)) {
			return res.status(400).json({
				success: false,
				message: 'ID invalide',
			});
		}

		const article = articleService.getArticleById(id);

		if (!article) {
			return res.status(404).json({
				success: false,
				message: 'Article non trouvé',
			});
		}

		res.json({
			success: true,
			data: article,
		});
	} catch (error) {
		next(error);
	}
};

/**
 * Crée un nouvel article
 * @route POST /api/articles
 */
exports.createArticle = (req, res, next) => {
	try {
		const result = articleService.createArticle(req.body);

		if (!result.success) {
			return res.status(400).json({
				success: false,
				errors: result.errors,
			});
		}

		res.status(201).json({
			success: true,
			message: 'Article créé avec succès',
			data: result.data,
		});
	} catch (error) {
		next(error);
	}
};

/**
 * Met à jour un article existant
 * @route PUT /api/articles/:id
 */
exports.updateArticle = (req, res, next) => {
	try {
		const id = parseInt(req.params.id);

		if (isNaN(id)) {
			return res.status(400).json({
				success: false,
				message: 'ID invalide',
			});
		}

		const result = articleService.updateArticle(id, req.body);

		if (!result.success) {
			const statusCode = result.error ? 404 : 400;
			return res.status(statusCode).json({
				success: false,
				message: result.error,
				errors: result.errors,
			});
		}

		res.json({
			success: true,
			message: 'Article mis à jour avec succès',
			data: result.data,
		});
	} catch (error) {
		next(error);
	}
};

/**
 * Supprime un article
 * @route DELETE /api/articles/:id
 */
exports.deleteArticle = (req, res, next) => {
	try {
		const id = parseInt(req.params.id);

		if (isNaN(id)) {
			return res.status(400).json({
				success: false,
				message: 'ID invalide',
			});
		}

		const deleted = articleService.deleteArticle(id);

		if (!deleted) {
			return res.status(404).json({
				success: false,
				message: 'Article non trouvé',
			});
		}

		res.status(204).send();
	} catch (error) {
		next(error);
	}
};
