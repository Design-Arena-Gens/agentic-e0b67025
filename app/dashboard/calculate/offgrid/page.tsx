'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sun, Home, Calculator, Battery, ArrowLeft, Download } from 'lucide-react';

export default function OffGridCalculator() {
  const [formData, setFormData] = useState({
    projectName: '',
    location: '',
    dailyConsumption: '',
    autonomyDays: '',
    systemVoltage: '24',
    budget: ''
  });
  const [results, setResults] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const consumption = parseFloat(formData.dailyConsumption);
    const autonomy = parseFloat(formData.autonomyDays);
    const voltage = parseFloat(formData.systemVoltage);
    
    const panelPower = 400;
    const numberOfPanels = Math.ceil((consumption * 1.3) / (panelPower * 0.85 * 5));
    const systemPower = numberOfPanels * panelPower / 1000;
    
    const batteryCapacity = (consumption * autonomy * 1.2) / (voltage * 0.5);
    const numberOfBatteries = Math.ceil(batteryCapacity / 200);
    
    const estimatedCost = (systemPower * 10000) + (numberOfBatteries * 3000);
    const annualProduction = systemPower * 1500;
    const annualSavings = consumption * 365 * 1.5;
    const paybackPeriod = estimatedCost / annualSavings;

    setResults({
      numberOfPanels,
      systemPower: systemPower.toFixed(2),
      batteryCapacity: batteryCapacity.toFixed(0),
      numberOfBatteries,
      estimatedCost: estimatedCost.toFixed(0),
      annualProduction: annualProduction.toFixed(0),
      annualSavings: annualSavings.toFixed(0),
      paybackPeriod: paybackPeriod.toFixed(1),
      co2Reduction: (annualProduction * 0.5).toFixed(0)
    });
  };

  const handleDownload = () => {
    const reportContent = `
RAPPORT DE CALCUL OFF-GRID
===========================

Projet: ${formData.projectName}
Localisation: ${formData.location}
Date: ${new Date().toLocaleDateString('fr-FR')}

DONNÉES D'ENTRÉE
----------------
Consommation journalière: ${formData.dailyConsumption} kWh
Jours d'autonomie: ${formData.autonomyDays} jours
Tension du système: ${formData.systemVoltage} V
Budget: ${formData.budget} MAD

RÉSULTATS DU DIMENSIONNEMENT
-----------------------------
Nombre de panneaux: ${results.numberOfPanels}
Puissance du système: ${results.systemPower} kWc
Capacité batterie: ${results.batteryCapacity} Ah
Nombre de batteries: ${results.numberOfBatteries}
Coût estimé: ${results.estimatedCost} MAD
Production annuelle: ${results.annualProduction} kWh
Économies annuelles: ${results.annualSavings} MAD
Période de retour: ${results.paybackPeriod} ans
Réduction CO2: ${results.co2Reduction} kg/an

RECOMMANDATIONS
---------------
- Panneaux solaires monocristallins 400W
- Batteries AGM ou Lithium-ion
- Régulateur de charge MPPT
- Onduleur autonome pur sinus
- Système de monitoring et protection
- Garantie 25 ans sur les panneaux
- Garantie 10 ans sur les batteries

Généré par Green Energy - ${new Date().toLocaleString('fr-FR')}
    `;

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rapport-offgrid-${formData.projectName.replace(/\s+/g, '-')}.txt`;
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
          <Link href="/dashboard/calculate" className="flex items-center space-x-3 px-4 py-3 bg-blue-50 text-blue-600 rounded-lg font-medium">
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
              <div className="bg-blue-100 p-3 rounded-lg">
                <Battery className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Calcul Off-grid</h1>
                <p className="text-gray-600">Dimensionnement de système autonome avec batteries</p>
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: Site isolé montagne"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: Ifrane"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: 15"
                    required
                    min="0"
                    step="0.1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Jours d'autonomie
                  </label>
                  <input
                    type="number"
                    value={formData.autonomyDays}
                    onChange={(e) => setFormData({ ...formData, autonomyDays: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: 3"
                    required
                    min="1"
                    max="7"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tension du système (V)
                  </label>
                  <select
                    value={formData.systemVoltage}
                    onChange={(e) => setFormData({ ...formData, systemVoltage: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="12">12V</option>
                    <option value="24">24V</option>
                    <option value="48">48V</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Budget disponible (MAD)
                  </label>
                  <input
                    type="number"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: 150000"
                    required
                    min="0"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-cyan-700 transition shadow-lg hover:shadow-xl"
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
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  <Download className="h-5 w-5" />
                  <span>Télécharger le rapport</span>
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Nombre de panneaux</h3>
                  <p className="text-3xl font-bold text-blue-600">{results.numberOfPanels}</p>
                  <p className="text-sm text-gray-600 mt-1">Panneaux de 400W</p>
                </div>

                <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Puissance du système</h3>
                  <p className="text-3xl font-bold text-cyan-600">{results.systemPower} kWc</p>
                  <p className="text-sm text-gray-600 mt-1">Puissance crête installée</p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Capacité batterie</h3>
                  <p className="text-3xl font-bold text-purple-600">{results.batteryCapacity} Ah</p>
                  <p className="text-sm text-gray-600 mt-1">À {formData.systemVoltage}V</p>
                </div>

                <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Nombre de batteries</h3>
                  <p className="text-3xl font-bold text-indigo-600">{results.numberOfBatteries}</p>
                  <p className="text-sm text-gray-600 mt-1">Batteries de 200Ah</p>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Coût estimé</h3>
                  <p className="text-3xl font-bold text-orange-600">{results.estimatedCost} MAD</p>
                  <p className="text-sm text-gray-600 mt-1">Installation complète</p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Période de retour</h3>
                  <p className="text-3xl font-bold text-green-600">{results.paybackPeriod} ans</p>
                  <p className="text-sm text-gray-600 mt-1">Retour sur investissement</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Impact environnemental</h3>
                <p className="text-gray-700">
                  Votre installation autonome permettra de réduire les émissions de CO₂ de <span className="font-bold text-blue-600">{results.co2Reduction} kg par an</span>, 
                  tout en vous offrant une indépendance énergétique totale.
                </p>
              </div>

              <div className="p-6 bg-blue-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-3">Recommandations</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    <span>Privilégier des batteries Lithium-ion pour une meilleure durée de vie</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    <span>Installer un régulateur MPPT pour optimiser la charge</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    <span>Prévoir un générateur de secours pour les périodes prolongées sans soleil</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    <span>Dimensionner les câbles selon la tension et la distance</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    <span>Installer un système de monitoring pour surveiller l'état des batteries</span>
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
