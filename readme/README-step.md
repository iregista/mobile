1. Phase 1 : Initialisation
    1.1. Création de projet
        >> npx @react-native-community/cli init
    1.2. Paquage initial
        >> npm install @react-navigation/native
        >> npm install react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated react-native-vector-icons
        >> npm install @react-navigation/native-stack
        >> npm install react-native-safe-area-context
        >> npm install react-native-remix-icon react-native-svg
        >> npx react-native link react-native-svg
    1.3. Lancer l'application
        >> npx react-native run-android
        >> npx react-native start --reset-cache
    1.4. Visualisation de Log
        >> npx react-native log-android
    1.5. Renommer le projet
        >> npx react-native-rename "belela" --bundleId com.belela
    1.6. Générer un apk
        >> ./gradlew assembleRelease


2. Phase 2 : Structuration
    2.1. Dossiers
        * assets
            - images
            
        * components
        * config
        * constants
        * contexts
        * core
        * helpers
        * hooks
        * models
        * navigations
        * resources
        * screens
        * store
        * utils
    2.2. Archicteture
        2.2.1. assets/
            Contient toutes les ressources statiques.
            Images (png, jpg, svg)
            Icônes
            Polices (fonts)

Fichiers audio/vidéo
👉 Aucune logique ici, uniquement des fichiers statiques.

components/

Composants UI réutilisables.

Buttons

Inputs

Cards

Modals

Loaders
👉 Pas de logique métier complexe, uniquement l’affichage et les interactions simples.

config/

Configurations globales de l’application.

Configuration API (axios, fetch)

Variables d’environnement

Configuration Firebase, Stripe, etc.

Paramètres globaux
👉 Centralise tout ce qui est configurable.

constants/

Constantes globales et immuables.

Couleurs

Tailles (spacing, fontSize)

Routes

Messages statiques

Types (enum)
👉 Évite les valeurs “magiques” dans le code.

contexts/

Gestion de l’état global via React Context.

AuthContext

ThemeContext

LanguageContext
👉 Utile quand Redux/Zustand n’est pas nécessaire.

core/

Cœur de l’application (logique métier principale).

Services

Use cases

Gestion des règles business

Abstraction du domaine
👉 C’est la partie la plus importante côté logique.

helpers/

Fonctions d’aide simples et ciblées.

Formatage de date

Validation de champs

Masquage de texte

Fonctions utilitaires spécifiques
👉 Généralement liées à un besoin précis.

hooks/

Hooks personnalisés.

useAuth

useFetch

useDebounce

useTheme
👉 Permet de réutiliser de la logique React.

models/

Modèles de données / structures.

Interfaces (TypeScript)

Schémas de données

Mapping API → App
👉 Définit la forme des données.

navigations/

Gestion de la navigation.

Stack Navigator

Tab Navigator

Drawer Navigator

Routes
👉 Centralise toute la logique de navigation.

resources/

Accès aux ressources externes.

API calls

Services réseau

Repositories

Endpoints
👉 Fait le lien entre le backend et l’application.

screens/

Écrans de l’application.

LoginScreen

HomeScreen

ProfileScreen
👉 Chaque écran compose plusieurs components.

store/

Gestion de l’état global (Redux, Zustand, MobX).

Store

Reducers

Actions

Slices
👉 Pour les états complexes et partagés.

utils/

Fonctions utilitaires génériques.

Manipulation d’objets

Gestion des erreurs

Fonctions réutilisables globalement
👉 Plus générique que helpers.
3. Phase 3
4. Phase 4
5. Phase 5
6. Phase 6
7. Phase 7
8. Phase 8
9. Phase 9































