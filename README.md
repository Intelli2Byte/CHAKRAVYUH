# Phishing Email Detector

A full-stack project that combines a machine learning model for phishing email detection with a React + TypeScript + Vite frontend.

## Summary
This project trains a **Logistic Regression** model using **TF-IDF vectorization** to classify emails as *Phishing* or *Safe*. The backend script cleans email text, vectorizes it, trains the model, and saves it for later use. The frontend is built with **React**, **TypeScript**, and **Vite**, providing a fast development experience with HMR and ESLint support.

## File Structure
* `train.py` — ML training script for phishing detection
* `Phishing_Email.csv` — Dataset file (place in project root)
* `model.pkl` — Trained model output
* `vectorizer.pkl` — Saved TF-IDF vectorizer output
* `src/` — React frontend source code
* `package.json` — Frontend dependencies and scripts
* `README.md` — Project documentation

## Setup Instructions

### Backend Setup
1. **Install required Python packages:** `pandas` and `scikit-learn`
2. **Place the dataset:** Ensure `Phishing_Email.csv` is in the project root directory
3. **Train the model:** Run the training script to generate `model.pkl` and `vectorizer.pkl`
4. **Ready for inference:** Once training completes, the model and vectorizer are ready for use

### Frontend Setup
1. **Install dependencies:** Install project dependencies using `npm install`
2. **Start dev server:** Start the development server to run the app locally with hot module reloading (`npm run dev`)
3. **Production linting:** For production builds, update the ESLint configuration to enable type-aware linting rules for stricter code quality

## Notes
* Ensure the dataset file is present before running the training script, otherwise it will show a missing file error.
* The React Compiler is not enabled by default in this template due to its impact on build performance.
* Optional plugins like `eslint-plugin-react-x` and `eslint-plugin-react-dom` can be added for React-specific linting.

## License
[MIT License](https://opensource.org/licenses/MIT)

## Contact
For questions or support, reach out at: mauryaneha2006@gmail.com
