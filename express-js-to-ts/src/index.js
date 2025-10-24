/**
 * Point d'entrée de l'application
 * Configure et démarre le serveur Express
 */

const express = require('express');
const cors = require('cors');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const articlesRouter = require('./routes/articles');

const app = express();
const PORT = process.env.PORT || 3000;

// ===== MIDDLEWARES =====
// Configuration CORS
app.use(cors());

// Parse le JSON dans les requêtes
app.use(express.json());

// Parse les données URL-encoded
app.use(express.urlencoded({ extended: true }));

// ===== ROUTES =====
// Route de base
app.get('/', (req, res) => {
	res.json({
		message: "Bienvenue sur l'API Articles",
		endpoints: {
			articles: '/api/articles',
			health: '/health',
		},
	});
});

// Route de health check
app.get('/health', (req, res) => {
	res.json({
		status: 'OK',
		timestamp: new Date().toISOString(),
	});
});

// Routes de l'API
app.use('/api/articles', articlesRouter);

// ===== GESTION DES ERREURS =====
// Route non trouvée (404)
app.use(notFound);

// Middleware de gestion globale des erreurs
app.use(errorHandler);

// ===== DÉMARRAGE DU SERVEUR =====
app.listen(PORT, () => {
	console.log(`✅ Serveur démarré sur le port ${PORT}`);
	console.log(`📍 http://localhost:${PORT}`);
	console.log(`📚 API Articles: http://localhost:${PORT}/api/articles`);
});

module.exports = app;
