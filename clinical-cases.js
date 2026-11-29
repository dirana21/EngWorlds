// Each case has a vocabulary target and a bilingual adaptation of the photographed task.
const clinicalCases = [
  [
    "Cavity", "Порожнина",
    "At autopsy, a man with tuberculosis had a 3 × 2 cm cavity in the upper lobe of his right lung. It communicated with a bronchus. Its thick wall had three layers: an inner pyogenic layer, a middle layer of tuberculous granulation tissue, and an outer layer of connective tissue. What is the most likely diagnosis?",
    "Під час розтину чоловіка з туберкульозом у верхній частці правої легені виявили порожнину розміром 3 × 2 см, яка сполучалася з бронхом. Її щільна стінка мала три шари: внутрішній піогенний, середній із туберкульозної грануляційної тканини та зовнішній зі сполучної тканини. Який діагноз найімовірніший?",
  ],
  [
    "Follicles", "Фолікули",
    "At autopsy, a 40-year-old woman with rheumatic arthritis had an enlarged, firm spleen. The cut surface was mahogany-colored, and the enlarged follicles resembled translucent grayish-white grains. What pathological process is most likely?",
    "Під час розтину 40-річної жінки з ревматичним артритом виявили збільшену щільну селезінку. На розрізі тканина мала колір червоного дерева, а збільшені фолікули нагадували напівпрозорі сірувато-білі зерна. Який патологічний процес найімовірніший?",
  ],
  [
    "Plaques", "Бляшки",
    "During the autopsy of a patient who died of cardiovascular failure, the right foot appeared dark. Grayish-red clots partially blocked vessels in the thigh. The vessel walls showed yellow-gray spots and fibrous plaques, some as hard as stone. Which clinicopathological form of atherosclerosis does this suggest?",
    "Під час розтину пацієнта, який помер від серцево-судинної недостатності, права стопа мала темне забарвлення. Сірувато-червоні згустки частково перекривали судини стегна. На стінках судин були жовтувато-сірі плями та фіброзні бляшки, деякі кам’янистої щільності. На яку клініко-патологічну форму атеросклерозу це вказує?",
  ],
  [
    "Necrosis", "Некроз",
    "A man with dysentery died eight days after the illness began. At autopsy, the walls of the sigmoid colon and rectum were thickened, and their mucosa was covered by a fibrinous membrane. Microscopy showed deep mucosal necrosis with fibrin in the necrotic material. What type of colitis is described?",
    "Чоловік із дизентерією помер через вісім днів після початку хвороби. Під час розтину виявили потовщені стінки сигмоподібної та прямої кишок, слизова яких була вкрита фібринозною плівкою. Мікроскопія показала глибокий некроз слизової оболонки та фібрин у некротичних масах. Який вид коліту описано?",
  ],
  [
    "Crescents", "Півмісяці",
    "A 28-year-old patient had high blood pressure, hematuria, and facial edema. Kidney failure progressed despite treatment, and the patient died of uremia six months later. On microscopy, epithelial cells and podocytes proliferated to form crescents in the glomerular capsules. The glomeruli also showed sclerosis and hyalinosis. What is the diagnosis?",
    "У 28-річного пацієнта були підвищений артеріальний тиск, гематурія та набряк обличчя. Попри лікування ниркова недостатність прогресувала, і через шість місяців пацієнт помер від уремії. Мікроскопія показала проліферацію епітеліальних клітин і подоцитів з утворенням півмісяців у капсулах клубочків, а також склероз і гіаліноз клубочків. Який діагноз?",
  ],
  [
    "Discharge", "Виділення",
    "A patient with diabetes suddenly developed severe right foot pain. The big toe was black, the surrounding tissues were swollen, and parts of the epidermis were peeling. There was a foul-smelling discharge. Which clinicopathological form of necrosis is described?",
    "У пацієнта з цукровим діабетом раптово виник сильний біль у правій стопі. Великий палець почорнів, навколишні тканини набрякли, а місцями епідерміс відшаровувався. Спостерігалися виділення з неприємним запахом. Яку клініко-патологічну форму некрозу описано?",
  ],
  [
    "Degranulation", "Дегрануляція",
    "A 35-year-old man with long-standing bronchial asthma died during an episode of status asthmaticus. Examination showed bronchiolar spasm and infiltration of the bronchiolar walls by eosinophils and lymphocytes. Mast cells showed signs of degranulation. Which hypersensitivity mechanism explains the findings?",
    "35-річний чоловік, який тривалий час мав бронхіальну астму, помер під час астматичного статусу. Дослідження виявило спазм бронхіол та інфільтрацію їхніх стінок еозинофілами й лімфоцитами. У мастоцитах були ознаки дегрануляції. Який механізм гіперчутливості пояснює ці зміни?",
  ],
  [
    "Stenosis", "Стеноз",
    "At autopsy, a man with mitral stenosis had firm, brown lungs. What pathological process had occurred in the lungs?",
    "Під час розтину чоловіка з мітральним стенозом виявили щільні бурі легені. Який патологічний процес відбувся в легенях?",
  ],
  [
    "Ascites", "Асцит",
    "A 63-year-old man with a 15-year history of chronic obstructive pulmonary emphysema died of progressive heart failure. The autopsy showed nutmeg liver cirrhosis, cyanotic induration of the kidneys and spleen, ascites, and lower-limb edema. What type of heart failure is consistent with these changes?",
    "63-річний чоловік, який 15 років мав хронічну обструктивну емфізему легень, помер від прогресивної серцевої недостатності. Під час розтину виявили мускатний цироз печінки, ціанотичну індурацію нирок і селезінки, асцит та набряки нижніх кінцівок. Якому типу серцевої недостатності відповідають ці зміни?",
  ],
  [
    "Erythrocytes", "Еритроцити",
    "The upper lobe of the right lung contained a firm, wedge-shaped patch of dark red tissue with clear margins. Histology showed necrotic alveolar walls and alveolar spaces packed with erythrocytes. What process occurred in the lung?",
    "У верхній частці правої легені виявили щільну клиноподібну ділянку темно-червоної тканини з чіткими межами. Гістологічно виявили некроз стінок альвеол, просвіт яких був заповнений еритроцитами. Який процес відбувся в легені?",
  ],
  [
    "Shin", "Гомілка",
    "After a car collision, a driver had a deformity in the middle third of the left shin. The broken ends of a bone with a triangular cross-section protruded from an open wound. Movement increased both pain and bleeding. Which bone was injured?",
    "Після зіткнення автомобілів у водія виявили деформацію середньої третини лівої гомілки. З відкритої рани виступали уламки кістки, яка мала трикутний поперечний переріз. Рух посилював біль і кровотечу. Яку кістку пошкоджено?",
  ],
  [
    "Cerebellum", "Мозочок",
    "An autopsy of a three-year-old child revealed a tumor in the cerebellum. It had no clear boundaries with the surrounding tissue. Histology showed small atypical cells with hyperchromatic nuclei. What type of tumor is most likely?",
    "Під час розтину трирічної дитини в мозочку виявили пухлину без чітких меж із навколишньою тканиною. Гістологічно вона складалася з дрібних атипових клітин із гіперхромними ядрами. Який тип пухлини найімовірніший?",
  ],
  [
    "Tonsils", "Мигдалики",
    "A six-year-old girl suddenly developed a sore throat and fever, followed by a pinpoint rash. Examination showed a reddened pharynx, a raspberry tongue, and enlarged bright-red tonsils with dull gray and yellow patches extending to nearby tissues. The submandibular lymph nodes were enlarged. Which disease is suggested?",
    "У шестирічної дівчинки раптово з’явилися біль у горлі та гарячка, а згодом дрібнокрапковий висип. Під час огляду виявили почервоніння глотки, малиновий язик і збільшені яскраво-червоні мигдалики з тьмяними сіро-жовтими вогнищами, що поширювалися на прилеглі тканини. Піднижньощелепні лімфовузли були збільшені. Для якої хвороби характерні ці зміни?",
  ],
  [
    "Fluid", "Рідина",
    "At autopsy, the kidneys were enlarged and had a coarsely uneven surface. They contained numerous smooth-walled cavities filled with clear fluid. What kidney disease is suggested by these findings?",
    "Під час розтину виявили збільшені нирки з великогорбистою поверхнею. У них було багато гладкостінних порожнин, заповнених прозорою рідиною. На яке захворювання нирок вказують ці зміни?",
  ],
  [
    "Ileum", "Клубова кишка",
    "A patient had sudden high fever and a painful, enlarged spleen. A maculopapular rash appeared on the abdomen on day ten. The patient died of peritonitis on day twenty-one. Autopsy showed deep ulcers around necrotic Peyer’s patches in the ileum. One ulcer had perforated, and diffuse fibrinopurulent peritonitis was present. Which disease is suspected?",
    "У пацієнта раптово виникла висока гарячка, селезінка була збільшена й болюча. На десятий день на животі з’явився плямисто-папульозний висип. На двадцять перший день пацієнт помер від перитоніту. Під час розтину виявили глибокі виразки в ділянці некротизованих пеєрових бляшок клубової кишки. Одна виразка була перфорована, спостерігався розлитий фібринозно-гнійний перитоніт. Яку хворобу можна запідозрити?",
  ],
  [
    "Valve", "Клапан",
    "At autopsy, crumbly brownish-red masses measuring 1–2 cm covered ulcerated areas on the outer surface of the aortic valve. What is the most likely diagnosis?",
    "Під час розтину на зовнішній поверхні аортального клапана виявили виразкові дефекти, вкриті крихкими буро-червоними утвореннями розміром 1–2 см. Який діагноз найімовірніший?",
  ],
  [
    "Palate", "Піднебіння",
    "A 23-year-old man developed a perforation of the hard palate with a firm, sharply demarcated mass. Microscopy of the removed tissue showed extensive caseous necrosis surrounded by granulation tissue with endovasculitis. The infiltrate contained lymphocytes and epithelioid cells, with plasma cells predominating. What disease is most likely?",
    "У 23-річного чоловіка виникла перфорація твердого піднебіння, у ділянці якої виявили щільне утворення з чіткими межами. Мікроскопія видаленої тканини показала велике вогнище казеозного некрозу, оточене грануляційною тканиною з ендоваскулітом. В інфільтраті були лімфоцити й епітеліоїдні клітини, переважали плазматичні клітини. Яке захворювання найімовірніше?",
  ],
  [
    "Tenesmus", "Тенезми",
    "A four-year-old preschooler developed fever, tenesmus, diarrhea, and bouts of abdominal pain. Stool analysis showed mucus and blood. What changes occur in the gastrointestinal tract during dysentery?",
    "У чотирирічної дитини, яка відвідувала дошкільний заклад, підвищилася температура, з’явилися тенезми, діарея та напади болю в животі. В аналізі калу виявили слиз і кров. Які зміни відбуваються у травному тракті при дизентерії?",
  ],
  [
    "Mediastinum", "Середостіння",
    "A 42-year-old man with chronic diffuse bronchitis died of cardiopulmonary failure. Autopsy showed overinflated, pale-gray lungs whose edges covered the mediastinum. The lungs did not collapse and crackled when cut. Finger pressure left a lasting indentation. The bronchi contained mucopurulent exudate. What is the most likely diagnosis?",
    "42-річний чоловік із хронічним дифузним бронхітом помер від серцево-легеневої недостатності. Під час розтину виявили надмірно роздуті блідо-сірі легені, краї яких прикривали середостіння. Легені не спадалися й хрустіли при розрізі. Після натискання пальцем залишалося стійке заглиблення. У бронхах був слизово-гнійний ексудат. Який діагноз найімовірніший?",
  ],
  [
    "Enamel", "Емаль",
    "Dental examination showed dark yellow and brown spots and stripes on the labial and lingual surfaces of the teeth. More than half of the tooth surface was affected, with destruction of enamel and dentin. What is the most likely diagnosis?",
    "Під час стоматологічного огляду на губних і язикових поверхнях зубів виявили темно-жовті й коричневі плями та смуги. Було уражено понад половину поверхні зубів, емаль і дентин були зруйновані. Який діагноз найімовірніший?",
  ],
  [
    "Pleura", "Плевра",
    "A 58-year-old man with a long history of heavy alcohol use died at home. At autopsy, the right lung was firm and enlarged, with a gray, uniform cut surface. Grayish membranous deposits covered the pleura. The alveoli contained fibrin strands, neutrophils, and hemolyzed red blood cells. What is the diagnosis?",
    "58-річний чоловік, який тривалий час вживав багато алкоголю, помер удома. Під час розтину права легеня була щільною та збільшеною, а на розрізі сірою й однорідною. Плевра була вкрита сіруватими плівчастими нашаруваннями. В альвеолах виявили нитки фібрину, нейтрофіли та гемолізовані еритроцити. Який діагноз?",
  ],
  [
    "Dentin", "Дентин",
    "Examination of the lateral surface of the first upper molar revealed a cone-shaped carious cavity. Its base faced the tooth surface, and its apex pointed toward the center of the tooth. Softened dentin was visible at the bottom of the cavity. What is the diagnosis?",
    "На бічній поверхні першого верхнього моляра виявили конусоподібну каріозну порожнину. Її основа була спрямована до поверхні зуба, а верхівка — до його центру. На дні порожнини було видно розм’якшений дентин. Який діагноз?",
  ],
  [
    "Thrombi", "Тромби",
    "A 49-year-old woman died of chronic kidney failure. At autopsy, her kidneys were small, firm, striated, and had areas of hemorrhage. Microscopy showed hematoxylin bodies. The glomerular capillaries resembled wire loops, with thickened basement membranes, occasional hyaline thrombi, and foci of fibrinoid necrosis. What is the most likely diagnosis?",
    "49-річна жінка померла від хронічної ниркової недостатності. Під час розтину виявили дрібні щільні нирки з посмугованістю та ділянками крововиливів. Мікроскопія показала гематоксилінові тільця. Капіляри клубочків нагадували дротяні петлі, їхні базальні мембрани були потовщені, подекуди виявлялися гіалінові тромби й вогнища фібриноїдного некрозу. Який діагноз найімовірніший?",
  ],
  [
    "Mucosa", "Слизова оболонка",
    "A dentist examined a pregnant woman with three round lesions on the oral mucosa, each up to 1 cm across. They appeared three days earlier and had whitish-gray surfaces and red borders. What diagnosis is suggested?",
    "Стоматолог оглянув вагітну жінку з трьома округлими ураженнями слизової оболонки порожнини рота діаметром до 1 см. Вони з’явилися три дні тому, мали білувато-сіру поверхню й червоний край. Який діагноз можна припустити?",
  ],
].map(([english, ukrainian, passage, translation], index) => ({
  english,
  ukrainian,
  passage,
  translation,
  type: "Клінічна лексика",
  caseNumber: `${Math.floor(index / 2) + 1}${index % 2 === 0 ? "А" : "Б"}`,
}));
