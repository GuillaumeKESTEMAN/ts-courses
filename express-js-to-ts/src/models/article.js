/**
 * Modèle Article
 * Représente la structure d'un article dans l'application
 */

class Article {
	/**
	 * Crée une nouvelle instance d'Article
	 * @param {number} id - L'identifiant unique de l'article
	 * @param {string} title - Le titre de l'article
	 * @param {string} content - Le contenu de l'article
	 * @param {Date} createdAt - Date de création
	 * @param {Date} updatedAt - Date de dernière modification
	 */
	constructor(
		id,
		title,
		content,
		createdAt = new Date(),
		updatedAt = new Date()
	) {
		this.id = id;
		this.title = title;
		this.content = content;
		this.createdAt = createdAt;
		this.updatedAt = updatedAt;
	}

	/**
	 * Valide les données de l'article
	 * @param {Object} data - Les données à valider
	 * @returns {Object} - Objet contenant isValid et errors
	 */
	static validate(data) {
		const errors = [];

		if (!data.title || typeof data.title !== 'string') {
			errors.push(
				'Le titre est requis et doit être une chaîne de caractères'
			);
		} else if (data.title.trim().length < 3) {
			errors.push('Le titre doit contenir au moins 3 caractères');
		} else if (data.title.length > 200) {
			errors.push('Le titre ne peut pas dépasser 200 caractères');
		}

		if (!data.content || typeof data.content !== 'string') {
			errors.push(
				'Le contenu est requis et doit être une chaîne de caractères'
			);
		} else if (data.content.trim().length < 10) {
			errors.push('Le contenu doit contenir au moins 10 caractères');
		} else if (data.content.length > 5000) {
			errors.push('Le contenu ne peut pas dépasser 5000 caractères');
		}

		return {
			isValid: errors.length === 0,
			errors,
		};
	}

	/**
	 * Crée un article à partir de données brutes
	 * @param {Object} data - Les données brutes
	 * @param {number} id - L'ID à assigner
	 * @returns {Article} - Une nouvelle instance d'Article
	 */
	static create(data, id) {
		return new Article(id, data.title.trim(), data.content.trim());
	}

	/**
	 * Met à jour les propriétés de l'article
	 * @param {Object} data - Les nouvelles données
	 */
	update(data) {
		if (data.title !== undefined) {
			this.title = data.title.trim();
		}
		if (data.content !== undefined) {
			this.content = data.content.trim();
		}
		this.updatedAt = new Date();
	}

	/**
	 * Convertit l'article en objet JSON
	 * @returns {Object} - Représentation JSON de l'article
	 */
	toJSON() {
		return {
			id: this.id,
			title: this.title,
			content: this.content,
			createdAt: this.createdAt,
			updatedAt: this.updatedAt,
		};
	}
}

module.exports = Article;
