#!/bin/bash

echo "========================================"
echo "  ArchiBuilder - Installation"
echo "========================================"
echo ""

echo "Installation des dépendances..."
npm install

if [ $? -ne 0 ]; then
    echo ""
    echo "ERREUR: L'installation a échoué."
    echo "Vérifiez que Node.js est installé (https://nodejs.org)"
    exit 1
fi

echo ""
echo "========================================"
echo "  Installation terminée avec succès!"
echo "========================================"
echo ""
echo "Pour lancer l'application, exécutez:"
echo "  npm run dev"
echo ""
echo "Ou exécutez: ./start.sh"
echo ""
