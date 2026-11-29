const biology1Words = [
  { english: "Apoptosis", ukrainian: "Апоптоз", pronunciation: "[ейпопто́усіс]", type: "Noun" },
  { english: "Carrier", ukrainian: "Носій", pronunciation: "[ке́ріер]", type: "Noun" },
  { english: "Chain", ukrainian: "Ланцюг", pronunciation: "[чейн]", type: "Noun" },
  { english: "Dysmenorrhea", ukrainian: "Дисменорея", pronunciation: "[дісменері́а]", type: "Noun" },
  { english: "Incompatibility", ukrainian: "Несумісність", pronunciation: "[інкемпетебі́літі]", type: "Noun" },
  { english: "Infertility", ukrainian: "Безпліддя", pronunciation: "[інферті́літі]", type: "Noun" },
  { english: "Maturation", ukrainian: "Дозрівання", pronunciation: "[метчуре́йшн]", type: "Noun" },
  { english: "Offspring", ukrainian: "Потомство, нащадки", pronunciation: "[о́фспрінґ]", type: "Noun" },
  { english: "Ovum", ukrainian: "Яйцеклітина", pronunciation: "[о́увем]", type: "Noun" },
  { english: "Pattern", ukrainian: "Закономірність", pronunciation: "[пе́терн]", type: "Noun" },
  { english: "Scrape", ukrainian: "Зішкріб", pronunciation: "[скрейп]", type: "Noun" },
  { english: "Sequence", ukrainian: "Послідовність", pronunciation: "[сі́квенс]", type: "Noun" },
  { english: "To define", ukrainian: "Визначати", pronunciation: "[ту діфа́йн]", type: "Verb" },
  { english: "To determine", ukrainian: "Встановлювати, визначати", pronunciation: "[ту діте́рмін]", type: "Verb" },
  { english: "To deliver", ukrainian: "Доставляти; народжувати", pronunciation: "[ту ділі́вер]", type: "Verb" },
  { english: "To introduce", ukrainian: "Вводити, представляти", pronunciation: "[ту інтреді́ус]", type: "Verb" },
  { english: "To label", ukrainian: "Позначати", pronunciation: "[ту ле́йбл]", type: "Verb" },
  { english: "To observe", ukrainian: "Спостерігати", pronunciation: "[ту ебзе́рв]", type: "Verb" },
  { english: "To occur", ukrainian: "Відбуватися, виникати", pronunciation: "[ту еке́р]", type: "Verb" },
  { english: "To release", ukrainian: "Вивільняти", pronunciation: "[ту рілі́с]", type: "Verb" },
  { english: "To resist", ukrainian: "Чинити опір", pronunciation: "[ту рі́зіст]", type: "Verb" },
  { english: "To restore", ukrainian: "Відновлювати", pronunciation: "[ту рісто́р]", type: "Verb" },
  { english: "To result in", ukrainian: "Призводити до", pronunciation: "[ту різа́лт ін]", type: "Verb" },
  { english: "To spread", ukrainian: "Поширюватися", pronunciation: "[ту спред]", type: "Verb" },
  { english: "Developmental", ukrainian: "Пов’язаний із розвитком", pronunciation: "[діве́лепме́нтл]", type: "Adjective" },
  { english: "Drastic", ukrainian: "Різкий, радикальний", pronunciation: "[дра́стік]", type: "Adjective" },
  { english: "Environmental", ukrainian: "Пов’язаний із довкіллям", pronunciation: "[інва́йренме́нтл]", type: "Adjective" },
  { english: "Germinal", ukrainian: "Зародковий", pronunciation: "[дже́рмінл]", type: "Adjective" },
  { english: "Haploid", ukrainian: "Гаплоїдний", pronunciation: "[хе́плоїд]", type: "Adjective" },
  { english: "Multiple", ukrainian: "Множинний", pronunciation: "[ма́лтіпл]", type: "Adjective" },
  { english: "Necessary", ukrainian: "Необхідний", pronunciation: "[не́сесе́рі]", type: "Adjective" },
  { english: "Provisional", ukrainian: "Попередній, тимчасовий", pronunciation: "[прові́женл]", type: "Adjective" },
  { english: "Similar", ukrainian: "Схожий", pronunciation: "[сі́мілар]", type: "Adjective" },
  { english: "Subnormal", ukrainian: "Нижчий за норму", pronunciation: "[сабно́рмл]", type: "Adjective" },
  { english: "Yellowish", ukrainian: "Жовтуватий", pronunciation: "[є́лоуіш]", type: "Adjective" },
  { english: "Approximately", ukrainian: "Приблизно", pronunciation: "[епро́ксімейтлі]", type: "Adverb" },
  { english: "Congenitally", ukrainian: "Вроджено", pronunciation: "[кондже́нітлі]", type: "Adverb" },
  { english: "Immediately", ukrainian: "Негайно", pronunciation: "[імі́діетлі]", type: "Adverb" },
  { english: "Respectively", ukrainian: "Відповідно", pronunciation: "[ріспе́ктівлі]", type: "Adverb" },
  { english: "Predominantly", ukrainian: "Переважно", pronunciation: "[прідо́мінентлі]", type: "Adverb" },
];

const biology2Words = [
  { english: "Acinus", ukrainian: "Ацинус", pronunciation: "[а́сінес]", type: "Noun" },
  { english: "Band", ukrainian: "Смуга", pronunciation: "[бенд]", type: "Noun" },
  { english: "Carnification", ukrainian: "Карніфікація", pronunciation: "[карніфіке́йшн]", type: "Noun" },
  { english: "Damage", ukrainian: "Пошкодження", pronunciation: "[де́мідж]", type: "Noun" },
  { english: "Dilation", ukrainian: "Розширення", pronunciation: "[дайле́йшн]", type: "Noun" },
  { english: "Infringement", ukrainian: "Порушення, утиск", pronunciation: "[інфрі́нджмент]", type: "Noun" },
  { english: "Layer", ukrainian: "Шар", pronunciation: "[ле́йер]", type: "Noun" },
  { english: "Magnification", ukrainian: "Збільшення", pronunciation: "[меґніфіке́йшн]", type: "Noun" },
  { english: "Permeability", ukrainian: "Проникність", pronunciation: "[перміебі́літі]", type: "Noun" },
  { english: "Palisade", ukrainian: "Палісад, ряд клітин", pronunciation: "[пелісе́йд]", type: "Noun" },
  { english: "Ratio", ukrainian: "Співвідношення", pronunciation: "[ре́йшіоу]", type: "Noun" },
  { english: "Smear", ukrainian: "Мазок", pronunciation: "[смір]", type: "Noun" },
  { english: "Specimen", ukrainian: "Зразок, препарат", pronunciation: "[спе́сімен]", type: "Noun" },
  { english: "Theca", ukrainian: "Оболонка", pronunciation: "[ті́ка]", type: "Noun" },
  { english: "Variety", ukrainian: "Різновид, різноманітність", pronunciation: "[вера́єті]", type: "Noun" },
  { english: "To belong", ukrainian: "Належати", pronunciation: "[ту бело́нґ]", type: "Verb" },
  { english: "To blur", ukrainian: "Розмивати", pronunciation: "[ту блер]", type: "Verb" },
  { english: "To carry out", ukrainian: "Виконувати", pronunciation: "[ту ке́рі аут]", type: "Verb" },
  { english: "To conduct", ukrainian: "Проводити", pronunciation: "[ту кенда́кт]", type: "Verb" },
  { english: "To detect", ukrainian: "Виявляти", pronunciation: "[ту діте́кт]", type: "Verb" },
  { english: "To impregnate", ukrainian: "Просочувати", pronunciation: "[ту імпреґне́йт]", type: "Verb" },
  { english: "To inherit", ukrainian: "Успадковувати", pronunciation: "[ту інхе́ріт]", type: "Verb" },
  { english: "To penetrate", ukrainian: "Проникати", pronunciation: "[ту пе́нітре́йт]", type: "Verb" },
  { english: "To prevent", ukrainian: "Запобігати", pronunciation: "[ту пріве́нт]", type: "Verb" },
  { english: "To proliferate", ukrainian: "Розмножуватися", pronunciation: "[ту прелі́фере́йт]", type: "Verb" },
  { english: "To separate", ukrainian: "Відокремлювати", pronunciation: "[ту се́пере́йт]", type: "Verb" },
  { english: "To specify", ukrainian: "Уточнювати, зазначати", pronunciation: "[ту спе́сіфай]", type: "Verb" },
  { english: "To underlie", ukrainian: "Лежати в основі", pronunciation: "[ту андерла́й]", type: "Verb" },
  { english: "Biconcave", ukrainian: "Двоввігнутий", pronunciation: "[байконке́йв]", type: "Adjective" },
  { english: "Compound", ukrainian: "Складний, складений", pronunciation: "[ко́мпаунд]", type: "Adjective" },
  { english: "Cryptal", ukrainian: "Криптальний", pronunciation: "[крі́птл]", type: "Adjective" },
  { english: "Loose", ukrainian: "Пухкий", pronunciation: "[лус]", type: "Adjective" },
  { english: "Myeloid", ukrainian: "Мієлоїдний", pronunciation: "[ма́єлоїд]", type: "Adjective" },
  { english: "Node-shaped", ukrainian: "Вузлоподібний", pronunciation: "[ноуд шейпт]", type: "Adjective" },
  { english: "Polygonal", ukrainian: "Багатокутний", pronunciation: "[пелі́ґенл]", type: "Adjective" },
  { english: "Predominant", ukrainian: "Переважний", pronunciation: "[прідо́мінент]", type: "Adjective" },
  { english: "Preliminary", ukrainian: "Попередній", pronunciation: "[прелі́міне́рі]", type: "Adjective" },
  { english: "Quantitative", ukrainian: "Кількісний", pronunciation: "[кво́нтітейтив]", type: "Adjective" },
  { english: "Rectangular", ukrainian: "Прямокутний", pronunciation: "[ректа́нґюлер]", type: "Adjective" },
  { english: "Squamous", ukrainian: "Плоский, лускатий", pronunciation: "[скве́ймес]", type: "Adjective" },
  { english: "Significant", ukrainian: "Значний", pronunciation: "[сіґні́фікент]", type: "Adjective" },
  { english: "Spindle-shaped", ukrainian: "Веретеноподібний", pronunciation: "[спі́ндл шейпт]", type: "Adjective" },
  { english: "Stellate", ukrainian: "Зірчастий", pronunciation: "[сте́лейт]", type: "Adjective" },
  { english: "Closely", ukrainian: "Щільно, близько", pronunciation: "[кло́услі]", type: "Adverb" },
  { english: "Diffusely", ukrainian: "Дифузно", pronunciation: "[діф’ю́слі]", type: "Adverb" },
  { english: "Eccentrically", ukrainian: "Ексцентрично", pronunciation: "[ексе́нтріклі]", type: "Adverb" },
  { english: "Extremely", ukrainian: "Надзвичайно", pronunciation: "[екстрі́млі]", type: "Adverb" },
  { english: "Insufficiently", ukrainian: "Недостатньо", pronunciation: "[інсефі́шентлі]", type: "Adverb" },
  { english: "Richly", ukrainian: "Рясно", pronunciation: "[рі́члі]", type: "Adverb" },
  { english: "Surgically", ukrainian: "Хірургічно", pronunciation: "[се́рджіклі]", type: "Adverb" },
];

const diseasesWords = [
  { english: "Scarlet fever", ukrainian: "Скарлатина", pronunciation: "[ска́рлет фі́вер]", type: "Noun" },
  { english: "Measles", ukrainian: "Кір", pronunciation: "[мі́злз]", type: "Noun" },
  { english: "Rubella", ukrainian: "Краснуха", pronunciation: "[рубе́ла]", type: "Noun" },
  { english: "Mumps (parotitis)", ukrainian: "Свинка", pronunciation: "[мампс (перета́йтіс)]", type: "Noun" },
  { english: "Whooping cough", ukrainian: "Кашлюк", pronunciation: "[ву́пінґ коф]", type: "Noun" },
  { english: "Diphtheria", ukrainian: "Дифтерія", pronunciation: "[діфті́ріа]", type: "Noun" },
  { english: "Cholera", ukrainian: "Холера", pronunciation: "[ко́лера]", type: "Noun" },
  { english: "Chicken-pox", ukrainian: "Вітряна віспа", pronunciation: "[чі́кін покс]", type: "Noun" },
  { english: "Plague", ukrainian: "Чума", pronunciation: "[плейґ]", type: "Noun" },
  { english: "Tetanus", ukrainian: "Правець", pronunciation: "[те́тенес]", type: "Noun" },
  { english: "Typhus", ukrainian: "Висипний тиф", pronunciation: "[та́йфес]", type: "Noun" },
  { english: "Typhoid fever", ukrainian: "Черевний тиф", pronunciation: "[та́йфоїд фі́вер]", type: "Noun" },
  { english: "Dysentery", ukrainian: "Дизентерія", pronunciation: "[ді́сентері]", type: "Noun" },
  { english: "Grippe (influenza, flu)", ukrainian: "Грип", pronunciation: "[ґріп (інфлуе́нза, флу)]", type: "Noun" },
  { english: "Tuberculosis", ukrainian: "Туберкульоз", pronunciation: "[тубе́рк'юло́усіс]", type: "Noun" },
  { english: "Rabies", ukrainian: "Сказ (водобоязнь)", pronunciation: "[ре́йбіз]", type: "Noun" },
  { english: "Malaria", ukrainian: "Малярія", pronunciation: "[меле́ріа]", type: "Noun" },
  { english: "Bronchitis", ukrainian: "Бронхіт", pronunciation: "[бронка́йтіс]", type: "Noun" },
  { english: "Pneumonia", ukrainian: "Пневмонія", pronunciation: "[ньюмо́уніа]", type: "Noun" },
  { english: "Pleurisy", ukrainian: "Плеврит", pronunciation: "[плу́ерісі]", type: "Noun" },
  { english: "Lung abscess", ukrainian: "Абсцес легені", pronunciation: "[ланґ е́бсес]", type: "Noun" },
  { english: "Neuralgia", ukrainian: "Невралгія", pronunciation: "[ньюра́лджа]", type: "Noun" },
  { english: "Neuritis", ukrainian: "Неврит", pronunciation: "[ньюра́йтіс]", type: "Noun" },
  { english: "Insult (stroke)", ukrainian: "Інсульт", pronunciation: "[і́нсалт (строук)]", type: "Noun" },
  { english: "Myocardial infarction", ukrainian: "Інфаркт міокарда", pronunciation: "[маєка́рдіел інфа́ркшн]", type: "Noun" },
  { english: "Ischemic heart disease", ukrainian: "Ішемічна хвороба серця", pronunciation: "[іскі́мік харт дізі́з]", type: "Noun" },
  { english: "Angina pectoris", ukrainian: "Стенокардія", pronunciation: "[енджа́йна пе́ктеріс]", type: "Noun" },
  { english: "Endocarditis", ukrainian: "Ендокардит", pronunciation: "[е́ндоукарда́йтіс]", type: "Noun" },
  { english: "Cardio-vascular insufficiency", ukrainian: "Серцево-судинна недостатність", pronunciation: "[ка́рдіоу-ва́ск'юлер інсефі́шенсі]", type: "Noun" },
  { english: "(Gastric, duodenal) ulcer", ukrainian: "Виразка (шлунка, дванадцятипалої кишки)", pronunciation: "[(ґа́стрік, д'юоді́нл) а́лсер]", type: "Noun" },
  { english: "Gastritis", ukrainian: "Гастрит", pronunciation: "[ґестра́йтіс]", type: "Noun" },
  { english: "Cholecystitis", ukrainian: "Холецистит", pronunciation: "[коулісіста́йтіс]", type: "Noun" },
  { english: "Pancreatitis", ukrainian: "Панкреатит", pronunciation: "[пенкріета́йтіс]", type: "Noun" },
  { english: "Diabetes mellitus", ukrainian: "Діабет", pronunciation: "[дайебі́тіз ме́літес]", type: "Noun" },
  { english: "Hepatitis", ukrainian: "Гепатит", pronunciation: "[хепета́йтіс]", type: "Noun" },
  { english: "Peritonitis", ukrainian: "Перитоніт", pronunciation: "[перітона́йтіс]", type: "Noun" },
  { english: "Renal failure", ukrainian: "Ниркова недостатність", pronunciation: "[рі́нл фе́йл'юр]", type: "Noun" },
  { english: "Nephritis", ukrainian: "Нефрит", pronunciation: "[нефра́йтіс]", type: "Noun" },
  { english: "Cystitis", ukrainian: "Цистит", pronunciation: "[сіста́йтіс]", type: "Noun" },
  { english: "Hernia", ukrainian: "Грижа", pronunciation: "[хе́рніа]", type: "Noun" },
  { english: "Appendicitis", ukrainian: "Апендицит", pronunciation: "[епендіса́йтіс]", type: "Noun" },
  { english: "Cancer", ukrainian: "Рак", pronunciation: "[ке́нсер]", type: "Noun" },
  { english: "Scurvy", ukrainian: "Цинга", pronunciation: "[ске́рві]", type: "Noun" },
  { english: "Gout", ukrainian: "Подагра", pronunciation: "[ґаут]", type: "Noun" },
  { english: "Quinsy (tonsillitis)", ukrainian: "Ангіна", pronunciation: "[кві́нзі (тонсіла́йтіс)]", type: "Noun" },
  { english: "A cold", ukrainian: "Застуда", pronunciation: "[е коулд]", type: "Noun" },
];

const physiologyWords = [
  { english: "Accommodation", ukrainian: "Акомодація, пристосування", pronunciation: "[екомеде́йшн]", type: "Noun" },
  { english: "Consequence", ukrainian: "Наслідок", pronunciation: "[ко́нсіквенс]", type: "Noun" },
  { english: "Contraction", ukrainian: "Скорочення", pronunciation: "[контре́кшн]", type: "Noun" },
  { english: "Disruption", ukrainian: "Порушення, розрив", pronunciation: "[дісра́пшн]", type: "Noun" },
  { english: "Disturbance", ukrainian: "Розлад, порушення", pronunciation: "[дісте́рбенс]", type: "Noun" },
  { english: "Effort", ukrainian: "Зусилля", pronunciation: "[е́ферт]", type: "Noun" },
  { english: "Graft", ukrainian: "Трансплантат", pronunciation: "[ґрафт]", type: "Noun" },
  { english: "Gyrus", ukrainian: "Звивина", pronunciation: "[джа́йрес]", type: "Noun" },
  { english: "Overstretching", ukrainian: "Надмірне розтягнення", pronunciation: "[о́уверстре́чінґ]", type: "Noun" },
  { english: "Putrefaction", ukrainian: "Гниття", pronunciation: "[п'ютріфе́кшн]", type: "Noun" },
  { english: "Sequence", ukrainian: "Послідовність", pronunciation: "[сі́квенс]", type: "Noun" },
  { english: "Shift", ukrainian: "Зміщення, зсув", pronunciation: "[шіфт]", type: "Noun" },
  { english: "Tinnitus", ukrainian: "Шум у вухах", pronunciation: "[тіна́йтес]", type: "Noun" },
  { english: "To accompany", ukrainian: "Супроводжувати", pronunciation: "[ту ека́мпені]", type: "Verb" },
  { english: "To dilate", ukrainian: "Розширювати", pronunciation: "[ту дайле́йт]", type: "Verb" },
  { english: "To evaluate", ukrainian: "Оцінювати", pronunciation: "[ту іве́льюейт]", type: "Verb" },
  { english: "To extend", ukrainian: "Подовжувати, розгинати", pronunciation: "[ту іксте́нд]", type: "Verb" },
  { english: "To indicate", ukrainian: "Вказувати", pronunciation: "[ту і́ндікейт]", type: "Verb" },
  { english: "To memorize", ukrainian: "Запам'ятовувати", pronunciation: "[ту ме́мерайз]", type: "Verb" },
  { english: "To process", ukrainian: "Обробляти", pronunciation: "[ту про́усес]", type: "Verb" },
  { english: "To reveal", ukrainian: "Виявляти, розкривати", pronunciation: "[ту ріві́л]", type: "Verb" },
  { english: "To submerge", ukrainian: "Занурювати", pronunciation: "[ту сабме́рдж]", type: "Verb" },
  { english: "Deteriorating", ukrainian: "Такий, що погіршується", pronunciation: "[діті́ріере́йтінґ]", type: "Adjective" },
  { english: "Executive", ukrainian: "Виконавчий", pronunciation: "[іґзе́к'ютів]", type: "Adjective" },
  { english: "Focal", ukrainian: "Вогнищевий", pronunciation: "[фо́укл]", type: "Adjective" },
  { english: "Intermittent", ukrainian: "Переривчастий", pronunciation: "[інтермі́тент]", type: "Adjective" },
  { english: "Previous", ukrainian: "Попередній", pronunciation: "[прі́віес]", type: "Adjective" },
  { english: "Profuse", ukrainian: "Рясний", pronunciation: "[проф'ю́с]", type: "Adjective" },
  { english: "Recurrent", ukrainian: "Рецидивний, повторний", pronunciation: "[реке́рент]", type: "Adjective" },
  { english: "Residual", ukrainian: "Залишковий", pronunciation: "[різі́джуел]", type: "Adjective" },
  { english: "Functionally", ukrainian: "Функціонально", pronunciation: "[фа́нкшенелі]", type: "Adverb" },
  { english: "Immediately", ukrainian: "Негайно", pronunciation: "[імі́діетлі]", type: "Adverb" },
  { english: "Mitotically", ukrainian: "Мітотично", pronunciation: "[майто́тіклі]", type: "Adverb" },
  { english: "Likely", ukrainian: "Ймовірно", pronunciation: "[ла́йклі]", type: "Adverb" },
  { english: "Primarily", ukrainian: "Насамперед, переважно", pronunciation: "[прайме́релі]", type: "Adverb" },
  { english: "Provisionally", ukrainian: "Попередньо, тимчасово", pronunciation: "[прові́женелі]", type: "Adverb" },
  { english: "Subcutaneously", ukrainian: "Підшкірно", pronunciation: "[сабк'юте́йніеслі]", type: "Adverb" },
  { english: "Sharply", ukrainian: "Різко", pronunciation: "[ша́рплі]", type: "Adverb" },
  { english: "Transversely", ukrainian: "Поперечно", pronunciation: "[тренсве́рслі]", type: "Adverb" },
];

const biology1Prompts = {
  Apoptosis: "Programmed cell death is called _____.", Carrier: "A person who carries a genetic trait without symptoms is a _____.", Chain: "DNA consists of a long _____ of nucleotides.", Dysmenorrhea: "Painful menstruation is known as _____.", Incompatibility: "Blood group _____ can cause complications during pregnancy.", Infertility: "The inability to conceive may be diagnosed as _____.", Maturation: "The final stage of cell _____ prepares it for its function.", Offspring: "Genes are passed from parents to their _____.", Ovum: "A mature female reproductive cell is called an _____.", Pattern: "The inheritance _____ was visible across three generations.", Scrape: "The doctor collected a skin _____ for examination.", Sequence: "A gene is defined by its DNA _____.",
  "To define": "Scientists _____ apoptosis as programmed cell death.", "To determine": "Genetic testing can _____ the cause of the disorder.", "To deliver": "The bloodstream can _____ oxygen to every tissue.", "To introduce": "The researcher will _____ the new method to the team.", "To label": "Technicians _____ each sample before analysis.", "To observe": "Doctors _____ the cells under a microscope.", "To occur": "Mutations may _____ during DNA replication.", "To release": "Cells _____ energy during metabolism.", "To resist": "Some bacteria can _____ antibiotics.", "To restore": "Treatment may _____ normal hormone levels.", "To result in": "Vitamin deficiency can _____ developmental problems.", "To spread": "Infections can _____ rapidly through a population.",
  Developmental: "Childhood is a period of rapid _____ change.", Drastic: "The treatment caused a _____ reduction in symptoms.", Environmental: "Air pollution is an _____ risk factor.", Germinal: "These cells belong to the _____ layer.", Haploid: "A human sperm cell is _____.", Multiple: "The patient showed _____ symptoms.", Necessary: "Water is _____ for all living organisms.", Provisional: "The researchers made a _____ diagnosis before all tests were complete.", Similar: "The twins have _____ genetic profiles.", Subnormal: "The result was slightly _____ but not critically low.", Yellowish: "The sample had a _____ color.", Approximately: "The human body contains _____ 37 trillion cells.", Congenitally: "The condition was present _____ rather than acquired later.", Immediately: "Severe allergic reactions must be treated _____.", Respectively: "The samples were labeled A and B, _____.", Predominantly: "The tissue is _____ composed of muscle cells.",
};

const biology2Prompts = {
  Acinus: "The secretory unit of a gland is called an _____.", Band: "A dark _____ can be seen across the muscle fiber.", Carnification: "The transformation of lung tissue into firm tissue is called _____.", Damage: "The biopsy showed severe tissue _____.", Dilation: "The _____ of the blood vessel increased its diameter.", Infringement: "Compression caused an _____ of the nerve.", Layer: "The epithelium forms a protective _____ over the surface.", Magnification: "The cells were examined under high _____.", Permeability: "Inflammation can increase capillary _____.", Palisade: "The cells formed a _____ around the central structure.", Ratio: "The nucleus-to-cytoplasm _____ helps identify the cell.", Smear: "A blood _____ was prepared on a glass slide.", Specimen: "The tissue _____ was fixed before staining.", Theca: "The ovarian follicle is surrounded by a _____.", Variety: "Histology reveals a wide _____ of cell shapes.",
  "To belong": "These fibers _____ to connective tissue.", "To blur": "Poor focus can _____ the image.", "To carry out": "The technician will _____ the staining procedure.", "To conduct": "Blood vessels _____ nutrients through the tissue.", "To detect": "Special stains help _____ abnormal cells.", "To impregnate": "Silver salts can _____ the tissue sample.", "To inherit": "Children _____ genetic traits from their parents.", "To penetrate": "Capillaries _____ deep into the tissue.", "To prevent": "Protective barriers _____ pathogens from entering.", "To proliferate": "Stem cells can _____ rapidly.", "To separate": "A thin membrane can _____ two tissue layers.", "To specify": "The report should _____ the type of epithelium.", "To underlie": "Connective tissue fibers _____ the epithelium.",
  Biconcave: "Red blood cells have a _____ shape.", Compound: "A gland may be simple or _____.", Cryptal: "The _____ epithelium lines the intestinal glands.", Loose: "Areolar tissue contains _____ connective fibers.", Myeloid: "Red bone marrow contains _____ tissue.", "Node-shaped": "The cell had a _____ appearance.", Polygonal: "Many epithelial cells are _____.", Predominant: "Collagen was the _____ component of the sample.", Preliminary: "The _____ diagnosis was confirmed by staining.", Quantitative: "The study provided _____ measurements of cell density.", Rectangular: "The cells were arranged in a _____ pattern.", Squamous: "Alveoli are lined by _____ epithelial cells.", Significant: "The sample showed a _____ increase in collagen.", "Spindle-shaped": "Fibroblasts often appear _____.", Stellate: "Astrocytes are _____ cells with many processes.",
  Closely: "The cells were _____ packed together.", Diffusely: "The stain was distributed _____ through the cytoplasm.", Eccentrically: "The nucleus was positioned _____.", Extremely: "The tissue was _____ fragile.", Insufficiently: "The sample was _____ fixed for diagnosis.", Richly: "The tissue was _____ supplied with blood vessels.", Surgically: "The lesion was removed _____.",
};

const diseasesPrompts = {
  "Scarlet fever": "A red rash and a sore throat may indicate _____.", Measles: "The child developed a widespread rash caused by _____.", Rubella: "Vaccination helps prevent _____ during pregnancy.", "Mumps (parotitis)": "Swollen salivary glands are a common sign of _____.", "Whooping cough": "Severe coughing fits are typical of _____.", Diphtheria: "A thick gray membrane in the throat may suggest _____.", Cholera: "Contaminated water can cause an outbreak of _____.", "Chicken-pox": "An itchy blister-like rash is typical of _____.", Plague: "Historically, fleas helped spread _____.", Tetanus: "A deep contaminated wound can lead to _____.", Typhus: "Body lice can transmit epidemic _____.", "Typhoid fever": "Salmonella Typhi causes _____.", Dysentery: "Bloody diarrhea can be a symptom of _____.", "Grippe (influenza, flu)": "Fever, muscle aches, and fatigue are common with _____.", Tuberculosis: "A persistent cough may require testing for _____.", Rabies: "A bite from an infected animal can transmit _____.", Malaria: "Mosquitoes transmit the parasites that cause _____.", Bronchitis: "Inflammation of the bronchial tubes is called _____.", Pneumonia: "The chest X-ray showed an infection consistent with _____.", Pleurisy: "Sharp pain while breathing can occur with _____.", "Lung abscess": "Imaging revealed a pus-filled cavity called a _____.", Neuralgia: "Sudden pain along a nerve is known as _____.", Neuritis: "Inflammation of a peripheral nerve is called _____.", "Insult (stroke)": "Sudden facial weakness can be a warning sign of an _____.", "Myocardial infarction": "A blocked coronary artery may cause a _____.", "Ischemic heart disease": "Reduced blood flow to the heart causes _____.", "Angina pectoris": "Chest pain during exertion is often called _____.", Endocarditis: "Infection of the inner lining of the heart is _____.", "Cardio-vascular insufficiency": "Severe circulatory problems may result from _____.", "(Gastric, duodenal) ulcer": "Burning stomach pain may be caused by a _____.", Gastritis: "Inflammation of the stomach lining is called _____.", Cholecystitis: "Gallbladder inflammation is known as _____.", Pancreatitis: "Severe upper abdominal pain may indicate _____.", "Diabetes mellitus": "Persistently high blood glucose is characteristic of _____.", Hepatitis: "Inflammation of the liver is called _____.", Peritonitis: "A ruptured appendix can lead to _____.", "Renal failure": "Dialysis may be necessary in severe _____.", Nephritis: "Inflammation of the kidneys is called _____.", Cystitis: "Painful urination is common with _____.", Hernia: "A loop of intestine may protrude through the abdominal wall in a _____.", Appendicitis: "Pain moving to the lower right abdomen may suggest _____.", Cancer: "Uncontrolled growth of abnormal cells is called _____.", Scurvy: "A severe vitamin C deficiency causes _____.", Gout: "Uric acid crystals in a joint can cause _____.", "Quinsy (tonsillitis)": "Severe inflammation around a tonsil may develop into _____.", "A cold": "Sneezing and a runny nose are common symptoms of _____.",
};

const physiologyPrompts = {
  Accommodation: "The eye changes lens shape during _____.", Consequence: "Muscle weakness may be a _____ of nerve damage.", Contraction: "A muscle produces movement through _____.", Disruption: "The injury caused a _____ of normal blood flow.", Disturbance: "An electrolyte _____ can affect the heartbeat.", Effort: "Breathing required extra _____ after exercise.", Graft: "The surgeon placed a skin _____ over the wound.", Gyrus: "The motor cortex lies within a cerebral _____.", Overstretching: "Ligament _____ can lead to a sprain.", Putrefaction: "Bacterial decomposition of tissue is called _____.", Sequence: "The reflex follows a fixed _____ of events.", Shift: "A sudden fluid _____ changed the blood pressure.", Tinnitus: "Persistent ringing in the ears is known as _____.",
  "To accompany": "Nausea may _____ severe pain.", "To dilate": "The pupils _____ in dim light.", "To evaluate": "The physician will _____ the patient's reflexes.", "To extend": "The triceps helps _____ the forearm.", "To indicate": "These symptoms may _____ nerve compression.", "To memorize": "Students _____ the stages of the cardiac cycle.", "To process": "The brain must _____ sensory information.", "To reveal": "The scan can _____ a focal lesion.", "To submerge": "The technician will _____ the sample in solution.",
  Deteriorating: "The patient needed urgent care because of a _____ condition.", Executive: "The frontal lobes support _____ functions such as planning.", Focal: "The examination revealed a _____ neurological deficit.", Intermittent: "The patient reported _____ episodes of pain.", Previous: "The _____ test showed a normal result.", Profuse: "The heat caused _____ sweating.", Recurrent: "The patient experiences _____ headaches.", Residual: "A small _____ volume remains after maximal exhalation.",
  Functionally: "The damaged tissue remained _____ inactive.", Immediately: "The reflex occurs _____ after stimulation.", Mitotically: "Stem cells divide _____ to produce new cells.", Likely: "Dehydration is _____ to reduce blood volume.", Primarily: "The kidneys are _____ responsible for filtering blood.", Provisionally: "The diagnosis was made _____ until more tests were available.", Subcutaneously: "Insulin is commonly injected _____.", Sharply: "The heart rate rose _____ during the stress test.", Transversely: "The muscle fibers were cut _____.",
};

const catalogs = {
  biology1: { defaultName: "Біологія 1", words: biology1Words, prompts: biology1Prompts, version: "biology-1-v1" },
  biology2: { defaultName: "Біологія 2", words: biology2Words, prompts: biology2Prompts, version: "biology-2-v1" },
  diseases: { defaultName: "Захворювання", words: diseasesWords, prompts: diseasesPrompts, version: "diseases-v1" },
  physiology: { defaultName: "Фізіологія", words: physiologyWords, prompts: physiologyPrompts, version: "physiology-v1" },
  clinical: {
    defaultName: "Клінічні задачі",
    words: clinicalCases,
    prompts: Object.fromEntries(clinicalCases.map(({ english, passage }) => {
      const description = passage.slice(0, passage.lastIndexOf(". ") + 1);
      return [english, description.replace(new RegExp(`\\b${english}\\b`, "i"), "_____")];
    })),
    version: "clinical-v1",
  },
};

const elements = {
  card: document.querySelector("#flashcard"), english: document.querySelector("#englishWord"), englishBack: document.querySelector("#englishWordBack"), ukrainian: document.querySelector("#ukrainianWord"), pronunciation: document.querySelector("#pronunciation"), current: document.querySelector("#currentNumber"), total: document.querySelector("#totalNumber"), progress: document.querySelector("#progressFill"), next: document.querySelector("#nextButton"), speak: document.querySelector("#speakButton"), shuffle: document.querySelector("#shuffleButton"), reset: document.querySelector("#resetButton"), toast: document.querySelector("#toast"), partOfSpeech: document.querySelector("#partOfSpeech"), deckTitle: document.querySelector("#deckTitle"), deckSize: document.querySelector("#deckSize"), catalogSelect: document.querySelector("#catalogSelect"), renameDeck: document.querySelector("#renameDeckButton"), renameDialog: document.querySelector("#renameDialog"), renameForm: document.querySelector("#renameForm"), deckNameInput: document.querySelector("#deckNameInput"), closeDialog: document.querySelector("#closeDialogButton"), cancelRename: document.querySelector("#cancelRenameButton"), modeButtons: document.querySelectorAll(".mode-button"), cardsPanel: document.querySelector("#cardsPanel"), quizPanel: document.querySelector("#quizPanel"), quizType: document.querySelector("#quizType"), quizScore: document.querySelector("#quizScore"), quizSentence: document.querySelector("#quizSentence"), quizTranslation: document.querySelector("#quizTranslation"), quizChoices: document.querySelector("#quizChoices"), quizNext: document.querySelector("#quizNext"), quizFeedback: document.querySelector("#quizFeedback"),
};

let currentCatalogId = catalogs[localStorage.getItem("wordly-catalog")] ? localStorage.getItem("wordly-catalog") : "biology1";
let activeCatalog;
let words = [];
let quizPrompts = {};
let deckName = "";
let currentIndex = 0;
let currentMode = localStorage.getItem("wordly-mode") === "quiz" ? "quiz" : "cards";
let quizScore = 0;
let quizAnswered = false;

function nameKey(id) { return `wordly-deck-name-${id}`; }
function indexKey(id) { return `wordly-index-${id}`; }
function versionKey(id) { return `wordly-deck-version-${id}`; }

function migrateLegacyBiology1() {
  if (!localStorage.getItem(nameKey("biology1")) && localStorage.getItem("wordly-deck-name")) localStorage.setItem(nameKey("biology1"), localStorage.getItem("wordly-deck-name"));
  if (!localStorage.getItem(indexKey("biology1")) && localStorage.getItem("wordly-index")) localStorage.setItem(indexKey("biology1"), localStorage.getItem("wordly-index"));
}

function catalogName(id) { return localStorage.getItem(nameKey(id)) || catalogs[id].defaultName; }

function refreshCatalogOptions() {
  [...elements.catalogSelect.options].forEach((option) => { option.textContent = catalogName(option.value); });
  elements.catalogSelect.value = currentCatalogId;
}

function activateCatalog(id) {
  currentCatalogId = id;
  activeCatalog = catalogs[id];
  const isClinical = id === "clinical";
  document.querySelector(".app-shell").classList.toggle("clinical-mode", isClinical);
  document.querySelector("#deckUnit").textContent = isClinical ? "задачі" : "слів";
  elements.next.querySelector("span").textContent = isClinical ? "Наступна задача" : "Наступне слово";
  words = [...activeCatalog.words];
  quizPrompts = activeCatalog.prompts;
  deckName = catalogName(id);
  currentIndex = Number.parseInt(localStorage.getItem(indexKey(id)) || "0", 10);
  if (localStorage.getItem(versionKey(id)) !== activeCatalog.version) {
    currentIndex = 0;
    localStorage.setItem(versionKey(id), activeCatalog.version);
  }
  if (!Number.isFinite(currentIndex) || currentIndex >= words.length) currentIndex = 0;
  quizScore = 0;
  localStorage.setItem("wordly-catalog", id);
  refreshCatalogOptions();
  setMode(currentMode);
  showToast(`Відкрито: ${deckName}`);
}

function updateHeader() {
  elements.deckTitle.textContent = deckName;
  elements.deckSize.textContent = words.length;
  elements.renameDeck.setAttribute("aria-label", `Перейменувати каталог ${deckName}`);
  elements.current.textContent = currentIndex + 1;
  elements.total.textContent = words.length;
  elements.progress.style.width = `${((currentIndex + 1) / words.length) * 100}%`;
  localStorage.setItem(indexKey(currentCatalogId), String(currentIndex));
}

function renderCard() {
  const word = words[currentIndex];
  updateHeader();
  elements.card.classList.remove("is-flipped");
  elements.card.setAttribute("aria-label", word.passage || `Англійське слово: ${word.english}`);
  elements.card.lang = word.passage ? "en" : "uk";
  elements.english.textContent = word.passage || word.english;
  elements.english.classList.toggle("long-word", word.english.length > 12);
  elements.englishBack.textContent = word.english;
  elements.ukrainian.textContent = word.translation || word.ukrainian;
  elements.pronunciation.textContent = word.passage ? `${word.english} — ${word.ukrainian}` : word.pronunciation;
  elements.partOfSpeech.textContent = word.caseNumber ? `Задача ${word.caseNumber}` : word.type;
}

function renderQuiz() {
  const word = words[currentIndex];
  updateHeader();
  elements.quizType.textContent = word.type;
  elements.quizSentence.textContent = quizPrompts[word.english];
  elements.quizTranslation.textContent = word.ukrainian;
  elements.quizScore.textContent = quizScore;
  elements.quizFeedback.hidden = true;
  elements.quizFeedback.className = "quiz-feedback";
  elements.quizNext.hidden = true;
  renderQuizChoices(word);
  quizAnswered = false;
}

function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function getQuizChoices(correctWord) {
  const sameType = shuffled(words.filter((word) => word !== correctWord && word.type === correctWord.type));
  const otherTypes = shuffled(words.filter((word) => word !== correctWord && word.type !== correctWord.type));
  const distractors = sameType.slice(0, 4);
  if (distractors.length < 4) distractors.push(...otherTypes.slice(0, 4 - distractors.length));
  return shuffled([correctWord, ...distractors]);
}

function expectedAnswer(word) { return word.english.replace(/^To\s+/i, ""); }

function renderQuizChoices(correctWord) {
  elements.quizChoices.replaceChildren();
  getQuizChoices(correctWord).forEach((word, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-button";
    button.dataset.word = word.english;
    const key = document.createElement("span");
    key.className = "choice-key";
    key.setAttribute("aria-hidden", "true");
    key.textContent = index + 1;
    const label = document.createElement("span");
    label.textContent = expectedAnswer(word);
    button.append(key, label);
    button.addEventListener("click", () => chooseQuizAnswer(button, word));
    elements.quizChoices.append(button);
  });
}

function renderActiveMode() { currentMode === "quiz" ? renderQuiz() : renderCard(); }

function setMode(mode) {
  currentMode = mode;
  elements.cardsPanel.hidden = mode !== "cards";
  elements.quizPanel.hidden = mode !== "quiz";
  elements.modeButtons.forEach((button) => {
    const isActive = button.dataset.mode === mode;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  localStorage.setItem("wordly-mode", mode);
  renderActiveMode();
}

function flipCard() {
  const word = words[currentIndex];
  elements.card.classList.toggle("is-flipped");
  const isFlipped = elements.card.classList.contains("is-flipped");
  if (word.passage) {
    elements.card.lang = isFlipped ? "uk" : "en";
    elements.card.setAttribute("aria-label", isFlipped ? word.translation : word.passage);
    return;
  }
  elements.card.setAttribute("aria-label", isFlipped ? `Переклад: ${word.ukrainian}. Вимова: ${word.pronunciation}` : `Англійське слово: ${word.english}`);
}

function nextCard() {
  currentIndex = (currentIndex + 1) % words.length;
  renderCard();
  if (currentIndex === 0) showToast("Каталог завершено — починаємо знову");
}

function nextQuiz() {
  currentIndex = (currentIndex + 1) % words.length;
  renderQuiz();
  if (currentIndex === 0) showToast(`Тест завершено: ${quizScore} з ${words.length}`);
}

function chooseQuizAnswer(button, selectedWord) {
  if (quizAnswered || button.disabled) return;
  const word = words[currentIndex];
  const isCorrect = selectedWord.english === word.english;
  elements.quizFeedback.hidden = false;
  if (isCorrect) {
    quizScore += 1;
    quizAnswered = true;
    elements.quizScore.textContent = quizScore;
    elements.quizChoices.querySelectorAll("button").forEach((choice) => {
      choice.disabled = true;
      if (choice.dataset.word === word.english) choice.classList.add("is-correct");
    });
    elements.quizFeedback.className = "quiz-feedback is-correct";
    elements.quizFeedback.textContent = `Правильно! ${word.english} — ${word.ukrainian}.`;
    elements.quizNext.hidden = false;
    elements.quizNext.focus();
  } else {
    button.classList.add("is-wrong");
    button.disabled = true;
    elements.quizFeedback.className = "quiz-feedback is-wrong";
    elements.quizFeedback.textContent = "Неправильно. Спробуйте інший варіант.";
  }
}

function speakWord() {
  if (!("speechSynthesis" in window)) { showToast("Озвучування не підтримується цим браузером"); return; }
  window.speechSynthesis.cancel();
  const word = words[currentIndex];
  const utterance = new SpeechSynthesisUtterance(word.passage || expectedAnswer(word));
  utterance.lang = "en-US";
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
}

function shuffleWords() {
  words = shuffled(words);
  currentIndex = 0;
  quizScore = 0;
  renderActiveMode();
  showToast(currentCatalogId === "clinical" ? "Задачі перемішано" : "Слова перемішано");
}

function resetDeck() {
  words = [...activeCatalog.words];
  currentIndex = 0;
  quizScore = 0;
  renderActiveMode();
  showToast("Починаємо спочатку");
}

function openRenameDialog() { elements.deckNameInput.value = deckName; elements.renameDialog.showModal(); elements.deckNameInput.select(); }
function closeRenameDialog() { elements.renameDialog.close(); }

function saveDeckName(event) {
  event.preventDefault();
  const nextName = elements.deckNameInput.value.trim();
  if (!nextName) return;
  deckName = nextName;
  localStorage.setItem(nameKey(currentCatalogId), deckName);
  updateHeader();
  refreshCatalogOptions();
  closeRenameDialog();
  showToast("Назву каталогу збережено");
}

let toastTimer;
function showToast(message) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => elements.toast.classList.remove("is-visible"), 2200);
}

elements.card.addEventListener("click", flipCard);
elements.next.addEventListener("click", nextCard);
elements.speak.addEventListener("click", speakWord);
elements.shuffle.addEventListener("click", shuffleWords);
elements.reset.addEventListener("click", resetDeck);
elements.catalogSelect.addEventListener("change", () => activateCatalog(elements.catalogSelect.value));
elements.renameDeck.addEventListener("click", openRenameDialog);
elements.renameForm.addEventListener("submit", saveDeckName);
elements.closeDialog.addEventListener("click", closeRenameDialog);
elements.cancelRename.addEventListener("click", closeRenameDialog);
elements.modeButtons.forEach((button) => button.addEventListener("click", () => setMode(button.dataset.mode)));
elements.quizNext.addEventListener("click", nextQuiz);
elements.renameDialog.addEventListener("click", (event) => { if (event.target === elements.renameDialog) closeRenameDialog(); });

document.addEventListener("keydown", (event) => {
  if (currentMode === "cards" && event.code === "Space") { event.preventDefault(); flipCard(); }
  if (currentMode === "cards" && event.code === "ArrowRight") nextCard();
  if (currentMode === "quiz" && /^[1-5]$/.test(event.key)) {
    const choice = elements.quizChoices.querySelectorAll("button")[Number(event.key) - 1];
    if (choice && !choice.disabled) choice.click();
  }
});

migrateLegacyBiology1();
refreshCatalogOptions();
activateCatalog(currentCatalogId);
