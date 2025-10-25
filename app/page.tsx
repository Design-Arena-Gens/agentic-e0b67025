import Link from 'next/link';
import { Sun, Zap, Battery, Droplets, CheckCircle, Users, Award, TrendingUp } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Sun className="h-8 w-8 text-green-600" />
              <span className="text-2xl font-bold text-gray-900">Green Energy</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-green-600 transition">Accueil</Link>
              <Link href="#about" className="text-gray-700 hover:text-green-600 transition">À propos</Link>
              <Link href="#contact" className="text-gray-700 hover:text-green-600 transition">Contact</Link>
              <Link href="/auth/signin" className="text-green-600 hover:text-green-700 font-semibold transition">Connexion</Link>
            </div>
          </div>
        </nav>
      </header>

      <section className="relative bg-gradient-to-br from-green-50 to-blue-50 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                Optimisez vos projets solaires facilement
              </h1>
              <p className="text-xl text-gray-600">
                Calculez, planifiez et gérez vos installations solaires avec précision et efficacité.
              </p>
              <Link 
                href="/auth/signin"
                className="inline-block bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition shadow-lg hover:shadow-xl"
              >
                Créer une note de calcul
              </Link>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-green-400 to-blue-500 rounded-2xl p-8 shadow-2xl">
                <Sun className="h-32 w-32 text-white mx-auto mb-4" />
                <div className="grid grid-cols-3 gap-4 text-white text-center">
                  <div>
                    <Zap className="h-8 w-8 mx-auto mb-2" />
                    <p className="text-sm">On-grid</p>
                  </div>
                  <div>
                    <Battery className="h-8 w-8 mx-auto mb-2" />
                    <p className="text-sm">Off-grid</p>
                  </div>
                  <div>
                    <Droplets className="h-8 w-8 mx-auto mb-2" />
                    <p className="text-sm">Pompage</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nos Services</h2>
            <p className="text-xl text-gray-600">Solutions complètes pour tous vos besoins en énergie solaire</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <Zap className="h-12 w-12 text-green-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Calcul On-grid</h3>
              <p className="text-gray-600 mb-4">
                Dimensionnez votre installation solaire connectée au réseau électrique pour maximiser votre autoconsommation et réduire vos factures.
              </p>
              <Link href="/auth/signin" className="text-green-600 font-semibold hover:text-green-700 transition">
                En savoir plus →
              </Link>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <Battery className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Calcul Off-grid</h3>
              <p className="text-gray-600 mb-4">
                Concevez un système autonome avec batteries pour une indépendance énergétique totale, idéal pour les sites isolés.
              </p>
              <Link href="/auth/signin" className="text-blue-600 font-semibold hover:text-blue-700 transition">
                En savoir plus →
              </Link>
            </div>
            <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <Droplets className="h-12 w-12 text-cyan-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Pompage Solaire</h3>
              <p className="text-gray-600 mb-4">
                Optimisez votre système de pompage solaire pour l'irrigation agricole ou l'approvisionnement en eau potable.
              </p>
              <Link href="/auth/signin" className="text-cyan-600 font-semibold hover:text-cyan-700 transition">
                En savoir plus →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Pourquoi nous choisir</h2>
            <p className="text-xl text-gray-600">Des solutions fiables pour un avenir durable</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Économie</h3>
              <p className="text-gray-600">
                Réduisez vos coûts énergétiques jusqu'à 70% avec nos solutions optimisées et rentabilisez votre investissement rapidement.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Fiabilité</h3>
              <p className="text-gray-600">
                Nos calculs précis et nos recommandations éprouvées garantissent la performance de votre installation sur le long terme.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-cyan-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sun className="h-10 w-10 text-cyan-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Durabilité</h3>
              <p className="text-gray-600">
                Contribuez à la transition énergétique et réduisez votre empreinte carbone avec une énergie propre et renouvelable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Témoignages</h2>
            <p className="text-xl text-gray-600">Ce que disent nos clients</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <Users className="h-12 w-12 text-green-600 mr-4" />
                <div>
                  <h4 className="font-bold text-gray-900">Ahmed Benali</h4>
                  <p className="text-gray-600 text-sm">Agriculteur, Marrakech</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "Grâce à Green Energy, j'ai pu dimensionner parfaitement mon système de pompage solaire. Mes coûts d'irrigation ont diminué de 80% et je contribue à la protection de l'environnement."
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <Award className="h-12 w-12 text-blue-600 mr-4" />
                <div>
                  <h4 className="font-bold text-gray-900">Fatima El Amrani</h4>
                  <p className="text-gray-600 text-sm">Directrice, Casablanca</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "L'outil de calcul on-grid nous a permis d'optimiser notre installation solaire d'entreprise. Interface intuitive, résultats précis, je recommande vivement!"
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-gradient-to-br from-green-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Prêt à démarrer votre projet solaire?</h2>
          <p className="text-xl mb-8">Créez votre compte gratuitement et commencez vos calculs dès maintenant</p>
          <Link 
            href="/auth/signin"
            className="inline-block bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition shadow-lg"
          >
            Commencer maintenant
          </Link>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Sun className="h-6 w-6 text-green-400" />
                <span className="text-xl font-bold">Green Energy</span>
              </div>
              <p className="text-gray-400">
                Votre partenaire pour des solutions solaires optimisées et durables.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/auth/signin" className="hover:text-white transition">Calcul On-grid</Link></li>
                <li><Link href="/auth/signin" className="hover:text-white transition">Calcul Off-grid</Link></li>
                <li><Link href="/auth/signin" className="hover:text-white transition">Pompage Solaire</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Entreprise</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#about" className="hover:text-white transition">À propos</Link></li>
                <li><Link href="#contact" className="hover:text-white transition">Contact</Link></li>
                <li><Link href="#" className="hover:text-white transition">Mentions légales</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Réseaux sociaux</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Facebook</a></li>
                <li><a href="#" className="hover:text-white transition">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Green Energy. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
