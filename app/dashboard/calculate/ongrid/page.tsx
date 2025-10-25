'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sun, Home, Calculator, Zap, ArrowLeft, Download } from 'lucide-react';

export default function OnGridCalculator() {
  const [formData, setFormData] = useState({
    projectName: '',
    location: '',
    dailyConsumption: '',
    peakPower: '',
    roofArea: '',
    budget: '',
    gridConnection: 'yes'
  });
  const [results, setResults] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const consumption = parseFloat(formData.dailyConsumption);
    const panelPower = 400;
    const numberOfPanels = Math.ceil(consumption / (panelPower * 0.85 * 5));
    const systemPower = numberOfPanels * panelPower / 1000;
    const estimatedCost = systemPower * 8000;
    const annualProduction = systemPower * 1500;
    const annualSavings = annualProduction * 1.2;
    const paybackPeriod = estimatedCost / annualSavings;

    setResults({
      numberOfPanels,
      systemPower: systemPower.toFixed(2),
      estimatedCost: estimatedCost.toFixed(0),
      annualProduction: annualProduction.toFixed(0),
      annualSavings: annualSavings.toFixed(0),
      paybackPeriod: paybackPeriod.toFixed(1),
      co2Reduction: (annualProduction * 0.5).toFixed(0)
    });
  };

  const handleDownload = () => {
    const reportContent = `
RAPPORT DE CALCUL ON-GRID
========================

Projet: ${formData.projectName}
Localisation: ${formData.location}
Date: ${new Date().toLocaleDateString('fr-FR')}

DONNÉES D'ENTRÉE
----------------
Consommation journalière: ${formData.dailyConsumption} kWh
Puissance de pointe: ${formData.peakPower} kW
Surface disponible: ${formData.roofArea} m²
Budget: ${formData.budget} MAD

RÉSULTATS DU DIMENSIONNEMENT
-----------------------------
Nombre de panneaux: ${results.numberOfPanels}
Puissance du système: ${results.systemPower} kWc
Coût estimé: ${results.estimatedCost} MAD
Production annuelle: ${results.annualProduction} kWh
Économies annuelles: ${results.annualSavings} MAD
Période de retour: ${results.paybackPeriod} ans
Réduction CO2: ${results.co2Reduction} kg/an

RECOMMANDATIONS
---------------
- Panneaux solaires monocristallins 400W
- Onduleur réseau triphasé
- Structure de montage en aluminium
- Système de monitoring en temps réel
- Garantie 25 ans sur les panneaux

Généré par Green Energy - ${new Date().toLocaleString('fr-FR')}
    `;

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rapport-ongrid-${formData.projectName.replace(/\s+/g, '-')}.txt`;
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
          <Link href="/dashboard/calculate" className="flex items-center space-x-3 px-4 py-3 bg-green-50 text-green-600 rounded-lg font-medium">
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
              <div className="bg-green-100 p-3 rounded-lg">
                <Zap className="h-8 w-8 text-green-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Calcul On-grid</h1>
                <p className="text-gray-600">Dimensionnement d'installation connectée au réseau</p>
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Ex: Installation résidentielle"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Ex: Casablanca"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Consommation journalière (kWh)
                  </label>
                  <input
                    type="number"
                    value={formData.dailyConsumption}
                    onChange={(e) => setFormData({ ...formData, dailyConsumption: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Ex: 30"
                    required
                    min="0"
                    step="0.1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Puissance de pointe (kW)
                  </label>
                  <input
                    type="number"
                    value={formData.peakPower}
                    onChange={(e) => setFormData({ ...formData, peakPower: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Ex: 5"
                    required
                    min="0"
                    step="0.1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Surface de toit disponible (m²)
                  </label>
                  <input
                    type="number"
                    value={formData.roofArea}
                    onChange={(e) => setFormData({ ...formData, roofArea: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Ex: 50"
                    required
                    min="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Budget disponible (MAD)
                  </label>
                  <input
                    type="number"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Ex: 100000"
                    required
                    min="0"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-4 rounded-lg font-semibold hover:from-green-700 hover:to-blue-700 transition shadow-lg hover:shadow-xl"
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
                  className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                >
                  <Download className="h-5 w-5" />
                  <span>Télécharger le rapport</span>
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Nombre de panneaux</h3>
                  <p className="text-3xl font-bold text-green-600">{results.numberOfPanels}</p>
                  <p className="text-sm text-gray-600 mt-1">Panneaux de 400W</p>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Puissance du système</h3>
                  <p className="text-3xl font-bold text-blue-600">{results.systemPower} kWc</p>
                  <p className="text-sm text-gray-600 mt-1">Puissance crête installée</p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Coût estimé</h3>
                  <p className="text-3xl font-bold text-purple-600">{results.estimatedCost} MAD</p>
                  <p className="text-sm text-gray-600 mt-1">Installation complète</p>
                </div>

                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Production annuelle</h3>
                  <p className="text-3xl font-bold text-yellow-600">{results.annualProduction} kWh</p>
                  <p className="text-sm text-gray-600 mt-1">Énergie produite par an</p>
                </div>

                <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Économies annuelles</h3>
                  <p className="text-3xl font-bold text-cyan-600">{results.annualSavings} MAD</p>
                  <p className="text-sm text-gray-600 mt-1">Réduction de facture</p>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Période de retour</h3>
                  <p className="text-3xl font-bold text-orange-600">{results.paybackPeriod} ans</p>
                  <p className="text-sm text-gray-600 mt-1">Retour sur investissement</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-3">Impact environnemental</h3>
                <p className="text-gray-700">
                  Votre installation permettra de réduire les émissions de CO₂ de <span className="font-bold text-green-600">{results.co2Reduction} kg par an</span>, 
                  soit l'équivalent de planter environ {Math.ceil(results.co2Reduction / 20)} arbres chaque année.
                </p>
              </div>

              <div className="mt-6 p-6 bg-blue-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-3">Recommandations</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Utiliser des panneaux monocristallins de haute qualité pour une meilleure efficacité</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Installer un onduleur réseau avec monitoring intégré</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Orienter les panneaux plein sud avec une inclinaison de 30-35°</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Prévoir un contrat de maintenance annuel pour optimiser la production</span>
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
