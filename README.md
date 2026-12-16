# Heart Disease Risk Prediction

An end-to-end healthcare analytics project developed as part of the **Post Graduate Diploma in Data Science and AI**, conducted by **Sankhya Analytics in collaboration with St. Xavier's College, Mumbai**.

The project explores the relationship between demographic characteristics, health conditions and lifestyle factors and the presence of heart disease. It then develops a machine-learning model to estimate an individual's probability of heart disease and presents the result through an interactive web interface.

> **Important:** This is an educational data-science project, not a clinically validated diagnostic or screening tool. Predictions should not be used to make medical decisions.

## Project objectives

- Explore associations between heart disease and demographic, medical-history and lifestyle variables.
- Perform exploratory data analysis (EDA) and feature engineering on a large health dataset.
- Build and compare predictive models while accounting for class imbalance.
- Evaluate both classification performance and the quality of predicted probabilities.
- Deploy the selected model through an interactive web interface.

## Dataset

The analysis uses a merged dataset containing **319,795 records and 19 columns**. The notebook describes the master dataset as being compiled by merging four individual datasets using the common `p_id` field.

The variables cover:
- **Lifestyle:** Smoking, AlcoholDrinking, PhysicalActivity and SleepTime
- **Demographics:** Sex, AgeCategory and Race
- **Health indicators:** BMI, PhysicalHealth, MentalHealth, GenHealth and DiffWalking
- **Medical history:** Asthma, KidneyDisease, SkinCancer, Stroke and Diabetic
- **Target:** HeartDisease

The target is imbalanced: approximately **91.44%** of records are labelled No Heart Disease and **8.56%** Heart Disease.

The notebook expects the merged dataset to be available locally as `master_df.csv`. The dataset itself is not included in this repository unless separately added with appropriate usage rights. The notebook also contains a Google Drive loading path; update that path or use the local CSV loading cell when running it outside Colab.

## Project workflow

### 1. Data management and preliminary analysis
- Loaded the merged master dataset and inspected its structure, data types and category labels.
- Checked record uniqueness and the distribution of the target variable.
- Reviewed inconsistencies in the diabetes categories and the distributions of key demographic variables.

### 2. Exploratory data analysis
The EDA was organized into three stages:

- **Univariate analysis:** Examined distributions and outliers in numerical variables and the distribution of categorical variables.
- **Bivariate analysis:** Studied disease-pair associations and heart-disease prevalence across demographic and health-related groups. Chi-square tests and effect-size measures were used for selected categorical comparisons.
- **Multivariate analysis:** Examined correlations and used a logistic-regression-based interpretation model to investigate the relationship between other diseases and heart disease.

### 3. Feature engineering and preparation
- Created derived variables, including an `is_disease` indicator.
- Categorized BMI, SleepTime, PhysicalHealth and MentalHealth for selected feature sets, while also retaining continuous-variable alternatives.
- Encoded categorical variables and developed **six alternative feature sets**.
- Used Variance Inflation Factor (VIF) checks to investigate multicollinearity, applying a threshold of 5 in the notebook.
- Split the data into training and test sets (80:20) and scaled numerical variables.
- Assessed feature significance and removed features with p-values above 0.05 in the relevant modelling workflow.

### 4. Model development and class-imbalance handling
The modelling experiments used Logistic Regression with four approaches:

1. Standard Logistic Regression
2. Logistic Regression with SMOTE
3. Class-weighted Logistic Regression
4. Logistic Regression with random undersampling

The notebook compared six feature sets and used ROC-AUC, precision and recall to guide model selection. Resampling was applied to training data rather than the held-out test set. Decision thresholds were selected using Youden's J statistic on validation/training-side predictions, rather than choosing a threshold from the test set.

The selected base model was **class-weighted Logistic Regression using Feature Set 1**.

### 5. Probability calibration and final model selection
Because the project aims to estimate risk probabilities, probability calibration was evaluated in addition to classification metrics.

The selected class-weighted Logistic Regression model was compared before and after:
- Sigmoid calibration (Platt scaling)
- Isotonic calibration

The notebook compared calibration curves, ROC-AUC, PR-AUC, Brier score, log loss, precision, recall and confusion matrices. It also performed a five-fold nested stratified cross-validation comparison.

The notebook selects the **sigmoid-calibrated class-weighted Logistic Regression model** as the final model.

## Model results

On the held-out test set, the sigmoid-calibrated model achieved:

| Metric | Result |
|---|---:|
| ROC-AUC | 0.83716 |
| Accuracy | 0.72 |
| Heart Disease precision | 0.21 |
| Heart Disease recall | 0.82 |
| Heart Disease F1-score | 0.33 |
| Brier score | 0.06577 |
| Log loss | 0.22814 |
| Decision threshold | 0.07419 |

The test-set classification report contains 5,475 Heart Disease cases and 58,484 No Heart Disease cases. At the validation-selected threshold, the model identifies a relatively high proportion of positive cases (82% recall), while positive predictive value is lower (21%). This trade-off is important when interpreting the output.

Calibration improved the probability metrics compared with the uncalibrated class-weighted model:

| Metric | Before calibration | Sigmoid calibrated |
|---|---:|---:|
| Brier score | 0.16743 | 0.06577 |
| Log loss | 0.50337 | 0.22814 |

Five-fold nested cross-validation results for the sigmoid-calibrated model were:
- ROC-AUC: **0.84168** (± 0.00385)
- PR-AUC: **0.34561** (± 0.00175)
- Brier score: **0.06579** (± 0.00017)
- Log loss: **0.22698** (± 0.00131)
- Recall: **0.80688** (± 0.01132)
- Precision: **0.21471** (± 0.00281)

These metrics describe performance on this dataset and evaluation setup; they do not establish clinical validity or generalizability to other populations.

## Deployment

The final sigmoid-calibrated Logistic Regression model was exported into JavaScript-compatible form. The export logic in the notebook includes:
- Model coefficients and calibration parameters
- Feature names and numerical scaling parameters
- The selected decision threshold
- A JavaScript prediction function
- A numerical comparison check against the scikit-learn model

Claude was used as a development assistant to help build the web interface and integrate the exported JavaScript model. The interface was designed to include:
- A dashboard area for presenting project charts and analytical findings
- A dedicated input area where users can enter health and lifestyle information and receive a predicted probability/risk output

The resulting HTML interface was uploaded to GitHub and made publicly viewable using a GitHub link.

**Repository setup note:** Add the actual deployed interface file (for example, `index.html`), exported JavaScript model file (for example, `heart_model.js`), notebook and any chart/assets required by the interface to this repository. Update the filenames below to match the files you upload.

### Running the notebook

1. Clone or download this repository.
2. Install the Python dependencies listed in `requirements.txt`.
3. Place `master_df.csv` in the location expected by the notebook, or update the CSV loading path.
4. Open the notebook in Jupyter Notebook, JupyterLab or Google Colab.
5. Run the cells in order.

The deployed HTML interface is intended to be opened through the GitHub Pages/public web link configured for the repository. A static HTML deployment does not require running the Python notebook on the hosting server.

## Technologies and tools

- Python
- Pandas and NumPy
- Matplotlib and Seaborn
- SciPy
- Statsmodels
- Scikit-learn
- Imbalanced-learn (SMOTE and random undersampling)
- JavaScript and HTML
- Claude (AI-assisted interface development)
- Git and GitHub

## Key learnings

- Following a structured, phase-wise data-science workflow, from data management and EDA to feature engineering, modelling, validation and deployment.
- Evaluating models beyond accuracy, particularly under class imbalance.
- Understanding the importance of probability calibration when a model's output is intended to represent risk.
- Using validation-based threshold selection and cross-validation to assess model behaviour.
- Using Claude as a development assistant to accelerate interface creation and model integration, while retaining the need to validate the exported model against the original implementation.

## Limitations

- The dataset is cross-sectional, so the analysis does not establish causation or track how an individual's risk changes over time.
- The target classes are imbalanced, and the selected threshold produces a precision-recall trade-off.
- The model is based on the variables available in the dataset; unobserved or unavailable clinical factors may affect predictions.
- The model has not been clinically validated and should not be used for diagnosis, treatment or medical decision-making.
- Performance on this dataset does not guarantee performance on other populations or in real-world clinical settings.

## Acknowledgements

This project was completed as part of the **Post Graduate Diploma in Data Science and AI**, conducted by **Sankhya Analytics in collaboration with St. Xavier's College, Mumbai**.
