/**
 * Middleware de gestion centralisée des erreurs
 */

/**
 * Middleware pour gérer les routes non trouvées (404)
 */
const notFound = (req, res, next) => {
	res.status(404).json({
		success: false,
		message: `Route non trouvée - ${req.originalUrl}`,
	});
};

/**
 * Middleware de gestion globale des erreurs
 */
const errorHandler = (err, req, res, next) => {
	console.error('Erreur:', err.message);

	const statusCode = err.statusCode || 500;

	res.status(statusCode).json({
		success: false,
		message: err.message || 'Erreur interne du serveur',
		...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
	});
};

module.exports = {
	notFound,
	errorHandler,
};
