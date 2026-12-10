import horasSettings from './assets/horas-exam-settings.webp';
import horasQuestions from './assets/horas-exam-questions.webp';
import hiddenTreasuresEvents from './assets/hidden-treasures-redesign-events.webp';
import hiddenTreasuresRestaurants from './assets/hidden-treasures-redesign-dining.webp';
import hiddenTreasuresSignIn from './assets/hidden-treasures-redesign-signin.webp';
import hiddenTreasuresProfile from './assets/hidden-treasures-redesign-profile.webp';
import hiddenTreasuresDetails from './assets/hidden-treasures-redesign-details.webp';
import hiddenTreasuresSaved from './assets/hidden-treasures-redesign-saved.webp';
import hiddenTreasuresPresentationUI from './assets/hidden-treasures-presentation-ui.jpg';

export const projectDetails = {
    asl: {
        name: 'ASL Brand E-Commerce',
        type: 'Web storefront',
        heading: 'Online clothing store',
        intro: 'The storefront lets shoppers browse clothing, choose a product variant, and submit an order through the checkout form.',
        imageAlt: 'ASL Brand clothing storefront',
        imageCaption: 'Storefront landing page',
        workflow: [
            ['Browse and choose', 'Shoppers browse products and select the variant they want to order.'],
            ['Submit an order', 'The checkout form validates the submitted details. Accepted orders are recorded in Google Sheets.'],
        ],
        architecture: [
            ['Storefront', 'Next.js, React, and Tailwind CSS power the catalog and checkout interface.'],
            ['Order intake', 'Zod validates the checkout form, and Google APIs record the order in Sheets.'],
        ],
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Zod', 'Google APIs'],
    },
    'movie-explorer': {
        name: 'Movie Explorer App',
        type: 'Web application',
        heading: 'Movie discovery and watch lists',
        intro: 'A React app for discovering movies from TMDB and keeping track of titles in Favorites or Watch Later.',
        imageAlt: 'Movie Explorer browsing interface',
        imageCaption: 'Movie Explorer home screen',
        workflow: [
            ['Explore movies', 'Browse titles from the TMDB catalog.'],
            ['Save a title', 'Add a movie to Favorites or Watch Later for future reference.'],
        ],
        architecture: [
            ['Web interface', 'React, React Router, and Bootstrap support the browsing interface.'],
            ['Catalog', 'The TMDB API provides the movie data.'],
        ],
        stack: ['React', 'Vite', 'React Router', 'Bootstrap', 'TMDB API'],
    },
    'online-education': {
        name: 'Online Education App',
        type: 'Mobile application',
        heading: 'Sign-in and live course content',
        intro: 'A Flutter learning app with PocketBase sign-in and course content that syncs in real time.',
        imageAlt: 'Online Education App interface',
        imageCaption: 'Online Education App preview',
        workflow: [
            ['Sign in', 'Learners access the app through PocketBase sign-in.'],
            ['Browse courses', 'Learners see course content as it syncs with the backend.'],
        ],
        architecture: [
            ['Mobile interface', 'Flutter and Dart power the learning app.'],
            ['Backend', 'PocketBase handles sign-in and course updates.'],
        ],
        stack: ['Flutter', 'Dart', 'PocketBase'],
    },
    horas: {
        name: 'Horas',
        type: 'Team graduation project',
        heading: 'Online exams and live proctoring',
        intro: 'Horas brings exam authoring, timed assessments, and remote proctoring into one web application. Instructors manage the exam and review its results. Students join with an access code, submit their answers, and see their score.',
        imageAlt: 'Horas landing page introducing the online exam proctoring platform',
        imageCaption: 'Horas landing page',
        workflow: [
            ['Create the assessment', 'The examiner sets the duration, passing mark, and access code, then adds multiple-choice questions with individual point values and publishes the exam.'],
            ['Join and calibrate', 'The student enters the access code and grants camera and microphone permissions. The monitoring engine initializes and establishes a baseline for signals such as head position and ambient sound.'],
            ['Take the exam', 'The student answers questions in a timed session. The browser streams camera frames to the backend, and the monitoring pipeline records events such as a missing face, another person in view, or a detected phone.'],
            ['Submit and review', 'The scoring service calculates the weighted multiple-choice result. The instructor can then review the submission alongside a timestamped event log and a downloadable PDF session report.'],
        ],
        gallery: {
            title: 'Inside the examiner portal',
            images: [
                { src: horasSettings, caption: 'Exam settings in Arabic', alt: 'Right-to-left Horas exam settings with fields for title, duration, and marks' },
                { src: horasQuestions, caption: 'Adding questions to an exam', alt: 'Horas question setup with manual entry and document upload options' },
            ],
        },
        architecture: [
            ['Web interface', 'React and Vite power the student and examiner portals. The interface supports Arabic and English, including right-to-left exam layouts.'],
            ['Application API', 'FastAPI handles authentication, exam creation, enrollment, and submissions. Pydantic validates API data, and SQLAlchemy links accounts, exams, questions, sessions, and events.'],
            ['Monitoring pipeline', 'WebSockets carry live camera frames. MediaPipe processes face and gaze signals, YOLO detects objects, and Isolation Forest and an LSTM analyze unusual behavior patterns. The report also documents an audio pipeline.'],
            ['Scoring and reporting', 'A separate scoring service grades answers. ReportLab creates a PDF with session summaries, event timestamps, and evidence snapshots where available.'],
        ],
        note: {
            title: 'What an alert means',
            text: 'An alert flags a moment for an examiner to review. The graduation report identifies poor lighting, background noise, and unstable connections as factors that affect monitoring. A single webcam also limits what the system can see.',
        },
        stack: ['React', 'Vite', 'Python', 'FastAPI', 'WebSockets', 'SQLAlchemy', 'Pydantic', 'MediaPipe', 'YOLO', 'Isolation Forest', 'LSTM', 'ReportLab'],
    },
    systemstore: {
        name: 'SystemStore',
        type: 'Windows desktop application',
        heading: 'Supermarket POS and inventory',
        intro: 'SystemStore connects barcode checkout with the stock, supplier, customer credit, and cash records a supermarket needs throughout the day. The Windows interface supports Arabic and English, with a dashboard for sales, invoices, and low-stock items.',
        imageCaption: 'Arabic dashboard with inventory, cash, and recent sales',
        workflow: [
            ['Set up products and receive stock', 'Staff create products with a unit, cost, and retail price. Receiving a supplier invoice records the purchase and adds the received quantity to inventory.'],
            ['Open a shift and sell', 'The cashier enters the opening balance, scans a barcode or searches for a product, then posts the sale. A cart can be held and resumed later, and a previous invoice can be found and reprinted.'],
            ['Record a return', 'Staff find the original invoice, select all or part of the sale, then register the cash refund against the open shift. Resalable items go back into stock.'],
            ['Close the shift', 'At closing, the cashier compares counted cash with the expected balance. The app also records customer and supplier payments so the corresponding accounts can be followed separately.'],
        ],
        architecture: [
            ['Desktop interface', 'C# and WPF/XAML provide the Windows screens, view models, localization, and receipt printing. Arabic layouts switch to right-to-left reading order.'],
            ['Domain model', 'The domain layer represents products, purchase and sale records, stock movements, customer credit, returns, and cash shifts.'],
            ['Persistence and workflows', 'EF Core maps the model to SQL Server. Migrations initialize reference data, and transactional workflows keep related purchase, sale, stock, and cash updates consistent.'],
            ['Verification', 'The repository includes xUnit and SQL Server integration tests for database migrations, rollback, and concurrent sales. Its Windows CI workflow runs the suite against LocalDB.'],
        ],
        example: {
            title: 'One sale and one return',
            text: 'In the repository walkthrough, the store receives 10 units and opens the cash drawer with 100. It sells two units for 60, then refunds 30 and restocks one resalable unit.',
            results: [['9 units', 'Stock after the return'], ['130', 'Expected closing cash']],
        },
        note: {
            title: 'Current return scope',
            text: 'The current return workflow supports full and partial returns on invoices that were paid entirely in cash and had zero discounts and tax.',
        },
        stack: ['C#', '.NET 10', 'WPF', 'XAML', 'MVVM', 'EF Core', 'SQL Server', 'xUnit'],
    },
    'hidden-treasures': {
        name: 'Hidden Treasures',
        type: 'DEPI team graduation project',
        heading: 'A redesigned travel discovery app',
        intro: 'Hidden Treasures brings stays, dining, events, car rentals, and a map into one Flutter app. The redesign gives discovery, listing details, saved places, and account flows a consistent visual system.',
        imageCaption: 'Explore screen captured from the redesigned Flutter app',
        workflow: [
            ['Explore by category', 'Open stays, dining, events, or car rentals from the home screen.'],
            ['Narrow the results', 'Search by name or location. Hotel, event, and car catalogs also support a maximum price.'],
            ['Open a listing', 'View the selected property, restaurant, event, or car in its details screen. Hotel details lead to room and date selection.'],
            ['Save an option', 'Use the heart in a catalog or details page and find the listing in the Saved tab.'],
        ],
        gallery: {
            title: 'Inside the redesigned app',
            images: [
                { src: hiddenTreasuresDetails, caption: 'Hotel details', alt: 'Redesigned hotel details with the nightly rate and a button to pick a room and dates' },
                { src: hiddenTreasuresEvents, caption: 'Events and ticket filters', alt: 'Redesigned events catalog with a search field, maximum ticket price, and event cards' },
                { src: hiddenTreasuresRestaurants, caption: 'Dining catalog', alt: 'Redesigned dining catalog with search, prices, ratings, and favorite controls' },
                { src: hiddenTreasuresSaved, caption: 'Saved places', alt: 'Saved places view showing a hotel bookmarked from its details page' },
                { src: hiddenTreasuresSignIn, caption: 'Sign-in', alt: 'Redesigned sign-in screen with email, password, and Google sign-in options' },
                { src: hiddenTreasuresProfile, caption: 'Profile', alt: 'Redesigned profile dashboard for account, notifications, settings, and help' },
            ],
            presentation: {
                src: hiddenTreasuresPresentationUI,
                alt: 'Hidden Treasures onboarding, sign-in, sign-up, and destination discovery screens',
                caption: 'App interface from the DEPI graduation presentation',
                url: 'https://www.linkedin.com/posts/ibrahimal-batrawshy_hidden-treasures-ugcPost-7403429791552434176-AHH5/',
            },
        },
        architecture: [
            ['Flutter and Material 3', 'Shared typography, color, and component styles cover navigation, cards, forms, and detail screens.'],
            ['Reusable catalogs', 'A shared catalog layout handles search, price filters, and listing cards across four categories.'],
            ['Saved places', 'Hydrated BLoC shares favorites between Explore, the catalogs, details, and the Saved tab.'],
        ],
        note: {
            title: 'About the screenshots',
            text: 'The redesigned app was captured from its Flutter web build at phone dimensions using sample listings. The graduation presentation below documents the original team interface.',
        },
        stack: ['Flutter', 'Dart', 'Material 3', 'Hydrated BLoC', 'Firebase', 'Flutter Map'],
    },
};
