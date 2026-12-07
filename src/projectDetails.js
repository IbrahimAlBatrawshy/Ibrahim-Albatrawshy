import horasSettings from './assets/horas-exam-settings.webp';
import horasQuestions from './assets/horas-exam-questions.webp';

export const projectDetails = {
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
        heading: 'Discover lesser-known places in Egypt',
        intro: 'Hidden Treasures is a Flutter app for visitors exploring Egypt. It brings lesser-known destinations and practical travel services into one place, so a visitor can go from finding somewhere to go to seeing where it is and how to get there.',
        imageCaption: 'The app’s splash screen and onboarding',
        workflow: [
            ['Get started', 'The onboarding screens introduce the app’s purpose. Firebase Authentication handles sign-in.'],
            ['Browse places and services', 'Travelers can explore destinations and local services such as restaurants, hotels, car rentals, and events.'],
            ['See places on the map', 'The interactive map shows where places are, helping visitors connect their travel plans with the locations they want to visit.'],
            ['Get directions', 'Google Maps supplies the map, and the app uses geolocation to draw a route to a selected place.'],
        ],
        architecture: [
            ['Mobile interface', 'Flutter and Dart power the onboarding, service browsing, and map screens in one mobile codebase.'],
            ['Authentication', 'Firebase Authentication handles the account sign-in flow separately from map and browsing features.'],
            ['Maps and location', 'Google Maps integration renders the interactive map. Geolocation provides the current position for the route flow.'],
            ['State management', 'BLoC manages application state, and HydratedBloc persists state that needs to carry over when the app is reopened.'],
        ],
        note: {
            title: 'Project context',
            text: 'The team presented Hidden Treasures as its final project for the Digital Egypt Pioneers Initiative cross-platform mobile development track.',
        },
        stack: ['Flutter', 'Dart', 'Firebase Authentication', 'BLoC', 'HydratedBloc', 'Google Maps API', 'Geolocation'],
    },
};
