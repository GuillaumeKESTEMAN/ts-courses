/**
 * Service Article
 * Contient toute la logique métier pour la gestion des articles
 */

const Article = require('../models/article');

class ArticleService {
	constructor() {
		// Simulation d'une base de données en mémoire
		this.articles = [
			new Article(1, 'Premier article', 'Contenu du premier article.'),
			new Article(2, 'Second article', 'Contenu du second article.'),
		];
		this.nextId = 3; // Compteur pour les nouveaux IDs
	}

	/**
	 * Récupère tous les articles
	 * @returns {Array<Article>} - Liste de tous les articles
	 */
	getAllArticles() {
		return this.articles.map((article) => article.toJSON());
	}

	/**
	 * Récupère un article par son ID
	 * @param {number} id - L'ID de l'article
	 * @returns {Article|null} - L'article trouvé ou null
	 */
	getArticleById(id) {
		const article = this.articles.find((a) => a.id === id);
		return article ? article.toJSON() : null;
	}

	/**
	 * Crée un nouvel article
	 * @param {Object} data - Les données de l'article
	 * @returns {Object} - L'article créé ou erreur de validation
	 */
	createArticle(data) {
		// Validation des données
		const validation = Article.validate(data);
		if (!validation.isValid) {
			return { success: false, errors: validation.errors };
		}

		// Création de l'article
		const newArticle = Article.create(data, this.nextId++);
		this.articles.push(newArticle);

		return { success: true, data: newArticle.toJSON() };
	}

	/**
	 * Met à jour un article existant
	 * @param {number} id - L'ID de l'article
	 * @param {Object} data - Les nouvelles données
	 * @returns {Object} - L'article mis à jour ou erreur
	 */
	updateArticle(id, data) {
		const article = this.articles.find((a) => a.id === id);

		if (!article) {
			return { success: false, error: 'Article non trouvé' };
		}

		// Validation des données (on permet les mises à jour partielles)
		const dataToValidate = {
			title: data.title !== undefined ? data.title : article.title,
			content:
				data.content !== undefined ? data.content : article.content,
		};

		const validation = Article.validate(dataToValidate);
		if (!validation.isValid) {
			return { success: false, errors: validation.errors };
		}

		// Mise à jour
		article.update(data);

		return { success: true, data: article.toJSON() };
	}

	/**
	 * Supprime un article
	 * @param {number} id - L'ID de l'article à supprimer
	 * @returns {boolean} - true si supprimé, false sinon
	 */
	deleteArticle(id) {
		const index = this.articles.findIndex((a) => a.id === id);

		if (index === -1) {
			return false;
		}

		this.articles.splice(index, 1);
		return true;
	}
}

// Export d'une instance unique (Singleton pattern)
module.exports = new ArticleService();
