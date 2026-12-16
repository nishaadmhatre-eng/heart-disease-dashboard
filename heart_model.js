const HEART_MODEL = {"features": ["Smoking", "AlcoholDrinking", "DiffWalking", "SleepTime", "BMI", "Sex", "AgeCategory_30-34", "AgeCategory_35-39", "AgeCategory_40-44", "AgeCategory_45-49", "AgeCategory_50-54", "AgeCategory_55-59", "AgeCategory_60-64", "AgeCategory_65-69", "AgeCategory_70-74", "AgeCategory_75-79", "AgeCategory_80 or older", "Race_Asian", "Race_Black", "Race_Hispanic", "PhysicalHealth", "MentalHealth", "GenHealth_Fair", "GenHealth_Good", "GenHealth_Poor", "GenHealth_Very good", "Asthma", "KidneyDisease", "SkinCancer", "Stroke", "Diabetic_binary"], "scaler": {"BMI": [28.321907823762096, 6.34740995088504], "SleepTime": [7.097972920151973, 1.4365482593706782], "PhysicalHealth": [3.373665160493441, 7.95233923975737], "MentalHealth": [3.9030707171781924, 7.959225098453001]}, "threshold": 0.07419182377526182, "members": [{"coef": [0.35964707644165217, -0.17399496272081266, 0.2614185978432661, -0.03840643289846647, 0.06955402170009754, 0.7382811826493877, 0.3971763381218058, 0.29671206177803255, 0.8427337898718859, 1.1150825111251947, 1.4857329931847658, 1.7512348093325727, 2.0462921548088127, 2.3442675641103685, 2.62919668406468, 2.897411055707069, 3.154079017779073, -0.46674278914188905, -0.18176584778408708, -0.04310699051075485, 0.04026414602633937, 0.05599557198729978, 1.5714956396543733, 1.0646599280516855, 1.900949742536175, 0.48112304109329496, 0.2874328116864822, 0.6761028909938785, 0.10496934347481632, 1.2265948586022688, 0.5121952303490392], "intercept": -3.856883334653364, "a": -0.9427286503219792, "b": 2.3626166290051427}, {"coef": [0.37948080146591767, -0.16979689259451497, 0.24109506421805632, -0.039905488750272056, 0.07016907405530695, 0.748567576238874, 0.4261204725904271, 0.4082395156877275, 0.9040559364343829, 1.160792188152341, 1.5625996126785915, 1.8488330352392903, 2.1623561893318364, 2.4188796322100896, 2.703779408242071, 2.972945491410542, 3.262625766578545, -0.5676773329636252, -0.17593020049124025, -0.05435456669711832, 0.03410208636886348, 0.052467677876771424, 1.589072290330163, 1.051877419153929, 1.8969463497867913, 0.46141230883818773, 0.3529452718840493, 0.6094157567824275, 0.10466611099651656, 1.2254136297003473, 0.5135403424816327], "intercept": -3.947598721213368, "a": -0.9346022649278304, "b": 2.357762851555095}, {"coef": [0.3801945071484232, -0.18432370109275048, 0.23688622913573823, -0.03581515475123267, 0.07137237851569068, 0.7468256452802824, 0.2638362798444009, 0.36930008974901696, 0.893666945877625, 1.1226763808682365, 1.51094411070178, 1.8436066420832027, 2.125435468458236, 2.3888342976537618, 2.7030454178247485, 2.9180386114135786, 3.224585993471879, -0.5361360763917106, -0.20784512952994824, -0.09969625591337407, 0.04199335396722398, 0.056971877963236654, 1.5861387245543472, 1.0703337529713277, 1.9329639690336478, 0.4777051143954932, 0.3172429462818553, 0.6528243043622011, 0.0990525354039571, 1.1875665591556066, 0.49266076103565615], "intercept": -3.9125733494769923, "a": -0.923363641959779, "b": 2.364788194990182}, {"coef": [0.3596287042093008, -0.16451314827253788, 0.2581568469169289, -0.036011013058590544, 0.07102030875973524, 0.7486889440365654, 0.3580482205330933, 0.30925762220262815, 0.8643491480839718, 1.0597234364222912, 1.544543457691636, 1.780716800500777, 2.1009392790576515, 2.3755839909429937, 2.677574125167105, 2.9290020665654937, 3.207050982318347, -0.46610703124331043, -0.1692724639943407, -0.08341618709319745, 0.0482685564490677, 0.057962169925622115, 1.593010364925599, 1.0928581834151134, 1.8820982319797188, 0.49933955214924824, 0.31854759301064406, 0.6504304836857172, 0.07879283166153135, 1.2223337339842597, 0.4983696155209358], "intercept": -3.911707532261377, "a": -0.9319506866115496, "b": 2.361473670911654}, {"coef": [0.3565384921992295, -0.20799331153379086, 0.26677351640490105, -0.04041596210155115, 0.07091407986404955, 0.7531543171273848, 0.3049095806490278, 0.38253637054803724, 0.8707307853874073, 1.1233588767174076, 1.4845655768922073, 1.7586267590787623, 2.086255258250578, 2.3408391520425265, 2.650027902104627, 2.8919961448677487, 3.189793405142703, -0.48227107324572427, -0.2025460865119438, -0.11640431162171753, 0.04087535062864881, 0.04624199597145654, 1.6194072347634654, 1.111548900079659, 1.948160258169182, 0.508842294186074, 0.33046187877914823, 0.6514495741090071, 0.1128940486242117, 1.2007249030814355, 0.5125937374850276], "intercept": -3.9209538908198143, "a": -0.905073999468916, "b": 2.321907301782282}]};

function predictHeartDisease(input) {
  const features = HEART_MODEL.features.map(name => {
    if (name in HEART_MODEL.scaler) {                       // standardised numbers
      const [mean, scale] = HEART_MODEL.scaler[name];
      const v = Number(input[name]);
      if (!Number.isFinite(v)) throw new Error("Missing number: " + name);
      return (v - mean) / scale;
    }
    if (name === "Sex") return input.Sex === "Male" ? 1 : 0;
    if (name === "Diabetic_binary")                         // derived feature
      return ["Yes", "Yes (during pregnancy)"].includes(input.Diabetic) ? 1 : 0;
    const cut = name.indexOf("_");
    if (cut > 0)                                            // dummy columns
      return input[name.slice(0, cut)] === name.slice(cut + 1) ? 1 : 0;
    if (!["Yes", "No"].includes(input[name])) throw new Error("Missing answer: " + name);
    return input[name] === "Yes" ? 1 : 0;
  });
  const probs = HEART_MODEL.members.map(m => {
    const z = m.coef.reduce((s, c, i) => s + c * features[i], m.intercept);
    return 1 / (1 + Math.exp(m.a * z + m.b));               // sigmoid (Platt) calibration
  });
  return probs.reduce((s, p) => s + p, 0) / probs.length;   // probability from 0 to 1
}

const HEART_MODEL_TESTS = [
 {
  "input": {
   "Smoking": "No",
   "AlcoholDrinking": "Yes",
   "DiffWalking": "No",
   "PhysicalActivity": "Yes",
   "SleepTime": 9,
   "BMI": 19.75,
   "Sex": "Female",
   "AgeCategory": "25-29",
   "Race": "Asian",
   "PhysicalHealth": 0,
   "MentalHealth": 0,
   "GenHealth": "Excellent",
   "Asthma": "No",
   "KidneyDisease": "No",
   "SkinCancer": "No",
   "Stroke": "No",
   "Diabetic": "No"
  },
  "expected": 0.001126820338459155
 },
 {
  "input": {
   "Smoking": "Yes",
   "AlcoholDrinking": "No",
   "DiffWalking": "No",
   "PhysicalActivity": "Yes",
   "SleepTime": 8,
   "BMI": 27.12,
   "Sex": "Male",
   "AgeCategory": "35-39",
   "Race": "White",
   "PhysicalHealth": 0,
   "MentalHealth": 0,
   "GenHealth": "Very good",
   "Asthma": "No",
   "KidneyDisease": "No",
   "SkinCancer": "No",
   "Stroke": "No",
   "Diabetic": "No"
  },
  "expected": 0.01416984155281371
 },
 {
  "input": {
   "Smoking": "Yes",
   "AlcoholDrinking": "No",
   "DiffWalking": "No",
   "PhysicalActivity": "Yes",
   "SleepTime": 10,
   "BMI": 24.82,
   "Sex": "Male",
   "AgeCategory": "30-34",
   "Race": "Black",
   "PhysicalHealth": 0,
   "MentalHealth": 0,
   "GenHealth": "Fair",
   "Asthma": "Yes",
   "KidneyDisease": "No",
   "SkinCancer": "No",
   "Stroke": "No",
   "Diabetic": "No"
  },
  "expected": 0.04039659144973279
 },
 {
  "input": {
   "Smoking": "No",
   "AlcoholDrinking": "No",
   "DiffWalking": "No",
   "PhysicalActivity": "Yes",
   "SleepTime": 8,
   "BMI": 24.81,
   "Sex": "Male",
   "AgeCategory": "75-79",
   "Race": "White",
   "PhysicalHealth": 0,
   "MentalHealth": 0,
   "GenHealth": "Very good",
   "Asthma": "No",
   "KidneyDisease": "No",
   "SkinCancer": "Yes",
   "Stroke": "No",
   "Diabetic": "No"
  },
  "expected": 0.10594737140350707
 },
 {
  "input": {
   "Smoking": "Yes",
   "AlcoholDrinking": "No",
   "DiffWalking": "Yes",
   "PhysicalActivity": "Yes",
   "SleepTime": 8,
   "BMI": 27.81,
   "Sex": "Male",
   "AgeCategory": "80 or older",
   "Race": "White",
   "PhysicalHealth": 30,
   "MentalHealth": 30,
   "GenHealth": "Poor",
   "Asthma": "Yes",
   "KidneyDisease": "Yes",
   "SkinCancer": "Yes",
   "Stroke": "Yes",
   "Diabetic": "Yes"
  },
  "expected": 0.9471054845529429
 }
];
