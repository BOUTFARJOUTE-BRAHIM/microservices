/**
 * =============================================================
 * Product Service - Point d'entrée du microservice
 * =============================================================
 * 
 * Microservice responsable de la gestion des produits.
 * 
 * Fonctionnalités :
 *   - Liste des produits (avec filtre par catégorie)
 *   - Détail d'un produit par ID
 * 
 * Port par défaut : 3001
 * 
 * Ce microservice est conçu pour être déployé dans un cluster
 * Kubernetes et communiquer avec les autres services via DNS interne.
 */

const express = require('express');
const cors = require('cors');

// Initialisation de l'application Express
const app = express();

// Port du service (configurable via variable d'environnement)
const PORT = process.env.PORT || 3001;

// =============================================================
// Middlewares
// =============================================================

// Activation de CORS pour permettre les requêtes cross-origin
// (nécessaire pour la communication avec le Frontend React)
app.use(cors());

// Parsing du JSON dans le body des requêtes
app.use(express.json());

// =============================================================
// Routes
// =============================================================

// Route de santé (Health Check) - utilisée par Kubernetes
// pour vérifier que le service est opérationnel
app.get('/health', (req, res) => {
  res.status(200).json({
    service: 'product-service',
    status: 'UP',
    timestamp: new Date().toISOString()
  });
});

// Routes des produits
const productRoutes = require('./routes/products');
app.use('/api/products', productRoutes);

// =============================================================
// Gestion des routes non trouvées (404)
// =============================================================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} non trouvée sur le Product Service`
  });
});

// =============================================================
// Démarrage du serveur
// =============================================================
app.listen(PORT, () => {
  console.log(`\n🚀 Product Service démarré avec succès !`);
  console.log(`📦 URL : http://0.0.0.0:${PORT}`);
  console.log(`❤️  Health Check : http://0.0.0.0:${PORT}/health`);
  console.log(`📋 Produits : http://0.0.0.0:${PORT}/api/products\n`);
});
