'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sun, Home, Calculator, Droplets, ArrowLeft, Download } from 'lucide-react';

export default function PumpingCalculator() {
  const [formData, setFormData] = useState({
    projectName: '',
    location: '',
    dailyWaterNeed: '',
    pumpingHeight: '',
    waterSource: 'well',
    pipeLength: '',
    budget: ''
  });
  const [results, setResults] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const waterNeed = parseFloat(formData.dailyWaterNeed);
    const height = parseFloat(formData.pumpingHeight);
    const pipeLength = parseFloat(formData.pipeLength);
    
    const hydraulicPower = (waterNeed * height * 9.81) / (3600 * 0.7);
    const pumpPower = hydraulicPower / 0.6;
    
    const panelPower = 400;
    const numberOfPanels = Math.ceil((pumpPower * 1.3) / (panelPower * 0.85 * 5));
    const systemPower = numberOfPanels * panelPower / 1000;
    
    const estimatedCost = (systemPower * 12000) + (pumpPower * 2000);
    const annualWaterCost = waterNeed * 365 * 0.5;
    const paybackPeriod = estimatedCost / annualWaterCost;
    const annualProduction = systemPower * 1500;

    setResults({
      numberOfPanels,
      systemPower: systemPower.toFixed(2),
      pumpPower: pumpPower.toFixed(2),
      hydraulicPower: hydraulicPower.toFixed(2),
      estimatedCost: estimatedCost.toFixed(0),
      annualWaterVolume: (waterNeed * 365).toFixed(0),
      annualSavings: annualWaterCost.toFixed(0),
      paybackPeriod: paybackPeriod.toFixed(1),
      co2Reduction: (annualProduction * 0.5).toFixed(0)
    });
  };

  const handleDownload = () => {
    const reportContent = `
RAPPORT DE CALCUL POMPAGE SOLAIRE
==================================

Projet: ${formData.projectName}
Localisation: ${formData.location}
Date: ${new Date().toLocaleDateString('fr-FR')}

DONNÉES D'ENTRÉE
----------------
Besoin journalier en eau: ${formData.dailyWaterNeed} m³
Hauteur de pompage: ${formData.pumpingHeight} m
Source d'eau: ${formData.waterSource}
Longueur de canalisation: ${formData.pipeLength} m
Budget: ${formData.budget} MAD

RÉSULTATS DU DIMENSIONNEMENT
-----------------------------
Nombre de panneaux: ${results.numberOfPanels}
Puissance du système: ${results.systemPower} kWc
Puissance de la pompe: ${results.pumpPower} kW
Puissance hydraulique: ${results.hydraulicPower} kW
Coût estimé: ${results.estimatedCost} MAD
Volume annuel pompé: ${results.annualWaterVolume} m³
Économies annuelles: ${results.annualSavings} MAD
Période de retour: ${results.paybackPeriod} ans
Réduction CO2: ${results.co2Reduction} kg/an

RECOMMANDATIONS
---------------
- Pompe immergée ou de surface selon la source
- Panneaux solaires monocristallins 400W
- Contrôleur de pompe MPPT
- Réservoir de stockage recommandé
- Système de filtration si nécessaire
- Protection contre la marche à sec
- Garantie 25 ans sur les panneaux
- Garantie 5 ans sur la pompe

SPÉCIFICATIONS TECHNIQUES
--------------------------
- Type de pompe: ${formData.waterSource === 'well' ? 'Immergée' : 'De surface'}
- Débit recommandé: ${(parseFloat(formData.dailyWaterNeed) / 6).toFixed(2)} m³/h
- Pression requise: ${(parseFloat(formData.pumpingHeight) * 0.1).toFixed(2)} bar
- Diamètre canalisation: ${parseFloat(formData.pipeLength) > 50 ? '2 pouces' : '1.5 pouces'}

Généré par Green Energy - ${new Date().toLocaleString('fr-FR')}
    `;

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rapport-pompage-${formData.projectName.replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-64 bg-white shadow-lg fixed h-full">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Sun className="h-8 w-8 text-green-600" />
            <span className="text-xl font-bold text-gray-900">Green Energy</span>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          <Link href="/dashboard" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition">
            <Home className="h-5 w-5" />
            <span>Accueil</span>
          </Link>
          <Link href="/dashboard/calculate" className="flex items-center space-x-3 px-4 py-3 bg-cyan-50 text-cyan-600 rounded-lg font-medium">
            <Calculator className="h-5 w-5" />
            <span>Nouveau calcul</span>
          </Link>
        </nav>
      </aside>

      <main className="flex-1 ml-64 p-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/dashboard" className="flex items-center text-gray-600 hover:text-gray-900 mb-6">
            <ArrowLeft className="h-5 w-5 mr-2" />
            Retour au tableau de bord
          </Link>

          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <div className="flex items-center space-x-4 mb-6">
              <div className="bg-cyan-100 p-3 rounded-lg">
                <Droplets className="h-8 w-8 text-cyan-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Pompage Solaire</h1>
                <p className="text-gray-600">Dimensionnement de système de pompage solaire</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom du projet
                  </label>
                  <input
                    type="text"
                    value={formData.projectName}
                    onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    placeholder="Ex: Irrigation ferme agricole"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Localisation
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    placeholder="Ex: Agadir"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Besoin journalier en eau (m³)
                  </label>
                  <input
                    type="number"
                    value={formData.dailyWaterNeed}
                    onChange={(e) => setFormData({ ...formData, dailyWaterNeed: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    placeholder="Ex: 50"
                    required
                    min="0"
                    step="0.1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hauteur de pompage (m)
                  </label>
                  <input
                    type="number"
                    value={formData.pumpingHeight}
                    onChange={(e) => setFormData({ ...formData, pumpingHeight: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    placeholder="Ex: 30"
                    required
                    min="0"
                    step="0.1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Source d'eau
                  </label>
                  <select
                    value={formData.waterSource}
                    onChange={(e) => setFormData({ ...formData, waterSource: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    required
                  >
                    <option value="well">Puits</option>
                    <option value="borehole">Forage</option>
                    <option value="river">Rivière</option>
                    <option value="lake">Lac</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Longueur de canalisation (m)
                  </label>
                  <input
                    type="number"
                    value={formData.pipeLength}
                    onChange={(e) => setFormData({ ...formData, pipeLength: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    placeholder="Ex: 100"
                    required
                    min="0"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Budget disponible (MAD)
                  </label>
                  <input
                    type="number"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    placeholder="Ex: 200000"
                    required
                    min="0"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-4 rounded-lg font-semibold hover:from-cyan-700 hover:to-blue-700 transition shadow-lg hover:shadow-xl"
              >
                Calculer le dimensionnement
              </button>
            </form>
          </div>

          {results && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Résultats du calcul</h2>
                <button
                  onClick={handleDownload}
                  className="flex items-center space-x-2 bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700 transition"
                >
                  <Download className="h-5 w-5" />
                  <span>Télécharger le rapport</span>
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Nombre de panneaux</h3>
                  <p className="text-3xl font-bold text-cyan-600">{results.numberOfPanels}</p>
                  <p className="text-sm text-gray-600 mt-1">Panneaux de 400W</p>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Puissance du système</h3>
                  <p className="text-3xl font-bold text-blue-600">{results.systemPower} kWc</p>
                  <p className="text-sm text-gray-600 mt-1">Puissance crête installée</p>
                </div>

                <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Puissance de la pompe</h3>
                  <p className="text-3xl font-bold text-teal-600">{results.pumpPower} kW</p>
                  <p className="text-sm text-gray-600 mt-1">Puissance électrique</p>
                </div>

                <div className="bg-gradient-to-br from-sky-50 to-sky-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Puissance hydraulique</h3>
                  <p className="text-3xl font-bold text-sky-600">{results.hydraulicPower} kW</p>
                  <p className="text-sm text-gray-600 mt-1">Puissance utile</p>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Coût estimé</h3>
                  <p className="text-3xl font-bold text-orange-600">{results.estimatedCost} MAD</p>
                  <p className="text-sm text-gray-600 mt-1">Installation complète</p>
                </div>

                <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Volume annuel</h3>
                  <p className="text-3xl font-bold text-indigo-600">{results.annualWaterVolume} m³</p>
                  <p className="text-sm text-gray-600 mt-1">Eau pompée par an</p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Économies annuelles</h3>
                  <p className="text-3xl font-bold text-green-600">{results.annualSavings} MAD</p>
                  <p className="text-sm text-gray-600 mt-1">Coût évité</p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Période de retour</h3>
                  <p className="text-3xl font-bold text-purple-600">{results.paybackPeriod} ans</p>
                  <p className="text-sm text-gray-600 mt-1">Retour sur investissement</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-xl mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Impact environnemental</h3>
                <p className="text-gray-700">
                  Votre système de pompage solaire permettra de réduire les émissions de CO₂ de <span className="font-bold text-cyan-600">{results.co2Reduction} kg par an</span>, 
                  tout en assurant un approvisionnement en eau fiable et économique.
                </p>
              </div>

              <div className="p-6 bg-cyan-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-3">Recommandations</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-cyan-600 mr-2">✓</span>
                    <span>Installer un réservoir de stockage pour assurer l'approvisionnement continu</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-600 mr-2">✓</span>
                    <span>Utiliser un contrôleur MPPT pour optimiser le rendement de la pompe</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-600 mr-2">✓</span>
                    <span>Prévoir un système de filtration adapté à la qualité de l'eau</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-600 mr-2">✓</span>
                    <span>Installer une protection contre la marche à sec pour préserver la pompe</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-600 mr-2">✓</span>
                    <span>Dimensionner correctement les canalisations pour minimiser les pertes de charge</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-600 mr-2">✓</span>
                    <span>Prévoir un entretien régulier de la pompe et du système de filtration</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
