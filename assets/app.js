
(() => {
  const CONFIG = window.SITE_CONFIG || {};
  const ROOT = window.__ROOT__ || './';
  const PAGE_ID = document.documentElement.dataset.page || '';
  const LANGS = ['de', 'ru', 'en'];
  const PAGE_I18N = window.PAGE_I18N || {};
  const storage = {
    get(key, fallback) { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch {} }
  };
  const langSession = {
    get(fallback='de') { try { return sessionStorage.getItem('site-lang') || fallback; } catch { return fallback; } },
    set(value) { try { sessionStorage.setItem('site-lang', value); } catch {} }
  };

  const PATHS = {
    home: `${ROOT}index.html`,
    services: `${ROOT}services/index.html`,
    quick: `${ROOT}quick-price/index.html`,
    portfolio: `${ROOT}portfolio/index.html`,
    about: `${ROOT}about/index.html`,
    contact: `${ROOT}contact/index.html`,
    impressum: `${ROOT}legal/impressum.html`,
    datenschutz: `${ROOT}legal/datenschutz.html`
  };

  const I18N = {
    de: {
      htmlLang:'de', brandTag:'Sauber. Pünktlich. Zuverlässig.', navHome:'Start', navServices:'Leistungen', navQuick:'Preis berechnen', navPortfolio:'Portfolio', navAbout:'Über den Service', navRequest:'Anfrage', navContact:'Kontakt', navImpressum:'Impressum', navDatenschutz:'Datenschutz', footerContact:'Kontakt', chooseLang:'Sprache', chooseTheme:'Darstellung', themeLight:'Hell', themeDark:'Dunkel', themeSystem:'System', ctaWhatsapp:'WhatsApp schreiben', ctaCall:'Anrufen', ctaRequest:'Anfrage senden', ctaPrice:'Preis berechnen', ctaBack:'Zurück', ctaPhotos:'Fotos per WhatsApp senden', mobileBarText:'Schneller Kontakt', hoursLabel:'Öffnungszeiten', areaLabel:'Einsatzgebiet', replyLabel:'Antwort meist', replyText:'2–6 Std.', laborOnly:'Alle Preisangaben verstehen sich als Arbeitsleistung. Materialkosten sind nicht enthalten und werden – falls benötigt – separat nach Beleg abgerechnet.', travel:'Anfahrt: 0,40 €/km – abhängig von der Entfernung.', priceSafety:'Größere Projekte kalkulieren wir nach Beschreibung, Fotos oder Besichtigung individuell.', reviewsBtn:'Google Bewertungen', noReviewsTitle:'Bewertungen', noReviewsText:'Echte Bewertungen werden hier später ergänzt. Der Platz für den Google-Business-Link ist bereits vorbereitet.', breadcrumbHome:'Start', whyBrandTitle:'Warum Kunden Handwerker & Blitz wählen', faqTitle:'Häufige Fragen', faqAreaQ:'Wo wird gearbeitet?', faqAreaA:'Im Raum Viersen, Krefeld, Mönchengladbach, Düsseldorf, Neuss und in der Regel bis etwa 50 km Umkreis. Weitere Entfernungen nach Absprache.', faqMaterialQ:'Sind Materialkosten enthalten?', faqMaterialA:'Nein. Alle Preise beziehen sich nur auf die Arbeitsleistung. Material wird separat nach Beleg abgerechnet.', faqReplyQ:'Wie schnell kommt eine Rückmeldung?', faqReplyA:'In der Regel innerhalb von 2 bis 6 Stunden während der Arbeitszeiten.', faqWhatsappQ:'Kann ich Fotos senden?', faqWhatsappA:'Ja. Die Anfrage kann über das Formular geschickt werden, Fotos danach direkt per WhatsApp.', faqPartnerQ:'Was passiert bei Elektro oder komplexer Sanitärarbeit?', faqPartnerA:'Solche Arbeiten werden nicht selbst ausgeführt. Falls erforderlich, koordinieren wir qualifizierte Partnerbetriebe.', footerCopy:'Handwerker-Service für Montage, kleine Reparaturen, Malerarbeiten, Tapeten, Boden, Türen, Leisten und Gartenhilfe.', serviceKitchen:'Küchenmontage', serviceFurniture:'Möbelmontage', serviceFloor:'Laminat / Vinyl / Boden', serviceTrim:'Türen & Leisten', servicePaint:'Malerarbeiten & Tapeten', serviceRepairs:'Kleinreparaturen', serviceGarden:'Gartenhilfe', all:'Alle', kitchen:'Küche', furniture:'Möbel', floor:'Boden', montage:'Montage', doors:'Türen & Leisten', repairs:'Reparaturen', garden:'Garten', before:'Vorher', after:'Nachher', whatInfluences:'Was beeinflusst den Preis?', includedTitle:'Typische Kleinaufträge', notIncludedTitle:'Nicht enthalten', copyCalc:'Berechnung kopieren', copySuccess:'Berechnung kopiert', sendCalcWhats:'Berechnung via WhatsApp', leaveRequest:'Anfrage senden', resultApprox:'Orientierungswert', exactAfter:'Die genaue Preisbestimmung erfolgt nach Beschreibung, Fotos oder Besichtigung.', formName:'Name', formCity:'Ort', formPhone:'Telefon', formService:'Leistung', formDesc:'Beschreibung', formWhen:'Wunschtermin / Zeitraum', formAddress:'Adresse', formConsent:'Ich habe die Datenschutzerklärung gelesen und bin mit der Verarbeitung meiner Daten zur Bearbeitung der Anfrage einverstanden.', formSubmit:'Anfrage senden', formWhatsapp:'In WhatsApp öffnen', formSuccess:'Danke, wir melden uns bald. Falls vorhanden, können Sie Fotos direkt per WhatsApp schicken.', formErrorsShort:'Bitte alle Pflichtfelder ausfüllen.', formErrorsDesc:'Bitte die Beschreibung mit mindestens 10 Zeichen ausfüllen.', formErrorsConsent:'Bitte zuerst der Datenschutzerklärung zustimmen.', formCooldown:'Bitte kurz warten, bevor Sie erneut senden.', formSending:'Wird gesendet ...', requestPrefix:'Hallo, ich möchte eine Anfrage stellen.', quickSelectTitle:'Leistung wählen', quickReset:'Neu starten', openMenu:'Menü öffnen', closeMenu:'Menü schließen', packageTitle:'Zeitpakete für typische Kleinaufträge', packageLead:'Die Pakete sind für typische kleinere Standardarbeiten gedacht. Maßgeblich ist nicht die Bezeichnung der Aufgabe, sondern der tatsächliche Aufwand und die Zeit vor Ort.', packageExplain:'Wenn eine Aufgabe im gebuchten Zeitrahmen erledigt werden kann, fällt sie unter das jeweilige Paket. Reicht die Zeit voraussichtlich nicht aus, empfehlen wir ein größeres Paket oder eine individuelle Kalkulation.', packageMiniList:'Einzelne kleine Arbeiten oder 1–2 kurze Aufgaben vor Ort.', packageStandardList:'Mehrere kleine Arbeiten in einem Termin oder ein mittlerer Standardauftrag.', packageDayList:'Mehrere typische Kleinaufträge an einem Tag oder ein klar begrenzter Arbeitseinsatz bis 6 Stunden.', packageWorkTitle:'Typische Arbeiten, die – je nach Aufwand – in die Pakete fallen können', packageNotTitle:'Was nicht in die Pakete fällt', serviceAreaLead:'Handwerker & Blitz arbeitet flexibel im Großraum Niederrhein und Rheinland.', analyticsNotice:'Standardmäßig ist keine Tracking- oder Cookie-Analytik aktiv.', consentBannerText:'Diese Website verwendet nur technisch erforderliche Speicherfunktionen. Optionale Analyse wird erst nach Ihrer Einwilligung geladen.', consentAccept:'Alle akzeptieren', consentReject:'Nur notwendige', consentSettings:'Einstellungen', consentManage:'Datenschutz-Einstellungen', consentTitle:'Datenschutz-Einstellungen', consentIntro:'Hier können Sie auswählen, ob optionale Analysefunktionen geladen werden dürfen. Erforderliche Speicherfunktionen für Sprache, Darstellung und Ihre Auswahl bleiben aktiv.', consentNecessary:'Erforderlich', consentNecessaryDesc:'Grundfunktionen der Website, Darstellung, Sprache und Ihre Datenschutz-Auswahl.', consentAnalytics:'Optionale Analyse', consentAnalyticsDesc:'Datensparsame Reichweitenmessung nur, wenn sie später im Projekt aktiviert wird.', consentExternal:'Externe Inhalte', consentExternalDesc:'Reserviert für künftige Karten, Videos oder andere externe Einbindungen.', consentSave:'Auswahl speichern', consentSaved:'Einstellungen gespeichert', packageMiniName:'Mini', packageStandardName:'Standard', packageDayName:'Tag', packageHour2:'bis 2 Stunden', packageHour4:'bis 4 Stunden', packageHour6:'bis 6 Stunden', portfolioEmpty:'Noch keine passenden Projekte gefunden.'
    },
    ru: {
      htmlLang:'ru', brandTag:'Аккуратно. Пунктуально. Надёжно.', navHome:'Главная', navServices:'Услуги', navQuick:'Рассчитать цену', navPortfolio:'Портфолио', navAbout:'О сервисе', navRequest:'Заявка', navContact:'Контакты', navImpressum:'Impressum', navDatenschutz:'Datenschutz', footerContact:'Контакты', chooseLang:'Язык', chooseTheme:'Тема', themeLight:'Светлая', themeDark:'Тёмная', themeSystem:'Системная', ctaWhatsapp:'Написать в WhatsApp', ctaCall:'Позвонить', ctaRequest:'Отправить заявку', ctaPrice:'Рассчитать цену', ctaBack:'Назад', ctaPhotos:'Отправить фото в WhatsApp', mobileBarText:'Быстрый контакт', hoursLabel:'Часы работы', areaLabel:'Зона работы', replyLabel:'Ответ обычно', replyText:'2–6 часов', laborOnly:'Все цены относятся только к работе. Материалы не включены и оплачиваются отдельно по чеку.', travel:'Выезд: 0,40 €/км в зависимости от расстояния.', priceSafety:'Крупные проекты оцениваются индивидуально по описанию, фото или после осмотра.', reviewsBtn:'Google отзывы', noReviewsTitle:'Отзывы', noReviewsText:'Реальные отзывы будут добавлены позже. Место под ссылку Google Business уже подготовлено.', breadcrumbHome:'Главная', whyBrandTitle:'Почему клиенты выбирают Handwerker & Blitz', faqTitle:'Частые вопросы', faqAreaQ:'Где вы работаете?', faqAreaA:'В районе Viersen, Krefeld, Mönchengladbach, Düsseldorf, Neuss и обычно в радиусе около 50 км. Дальше — по договорённости.', faqMaterialQ:'Материалы включены в цену?', faqMaterialA:'Нет. Все цены относятся только к работе. Материалы оплачиваются отдельно по чеку.', faqReplyQ:'Как быстро приходит ответ?', faqReplyA:'Обычно в течение 2–6 часов в рабочее время.', faqWhatsappQ:'Можно отправить фото?', faqWhatsappA:'Да. Заявку можно оставить через форму, а фото потом быстро отправить через WhatsApp.', faqPartnerQ:'Что с электрикой и сложной сантехникой?', faqPartnerA:'Такие работы не выполняются самостоятельно. При необходимости координируются квалифицированные партнёры.', footerCopy:'Сервис по монтажу, мелкому ремонту, покраске, обоям, полу, дверям, плинтусам и помощи по саду.', serviceKitchen:'Монтаж кухни', serviceFurniture:'Сборка мебели', serviceFloor:'Ламинат / винил / пол', serviceTrim:'Двери и плинтусы', servicePaint:'Покраска, обои и стены', serviceRepairs:'Мелкий ремонт', serviceGarden:'Помощь по саду', all:'Все', kitchen:'Кухня', furniture:'Мебель', floor:'Пол', montage:'Монтаж', doors:'Двери и плинтусы', repairs:'Ремонт', garden:'Сад', before:'До', after:'После', whatInfluences:'Что влияет на цену?', includedTitle:'Типовые небольшие задачи', notIncludedTitle:'Что не входит', copyCalc:'Скопировать расчёт', copySuccess:'Расчёт скопирован', sendCalcWhats:'Отправить расчёт в WhatsApp', leaveRequest:'Оставить заявку', resultApprox:'Ориентировочная цена', exactAfter:'Точная цена определяется после описания, фото или осмотра.', formName:'Имя', formCity:'Город', formPhone:'Телефон', formService:'Услуга', formDesc:'Описание', formWhen:'Желаемая дата / срок', formAddress:'Адрес', formConsent:'Я ознакомился(ась) с политикой конфиденциальности и согласен(на) на обработку данных для ответа на заявку.', formSubmit:'Отправить заявку', formWhatsapp:'Открыть в WhatsApp', formSuccess:'Спасибо, мы скоро свяжемся. Если есть фото, можно сразу отправить их через WhatsApp.', formErrorsShort:'Пожалуйста, заполните обязательные поля.', formErrorsDesc:'Описание должно содержать минимум 10 символов.', formErrorsConsent:'Сначала подтвердите согласие с политикой конфиденциальности.', formCooldown:'Подождите немного перед повторной отправкой.', formSending:'Отправка ...', requestPrefix:'Здравствуйте, хочу оставить заявку.', quickSelectTitle:'Выберите услугу', quickReset:'Начать заново', openMenu:'Открыть меню', closeMenu:'Закрыть меню', packageTitle:'Пакеты по времени для типовых небольших заказов', packageLead:'Пакеты предназначены для типовых небольших стандартных работ. Решающее значение имеет не название задачи, а фактический объём и время на месте.', packageExplain:'Если задачу можно выполнить в рамках заказанного времени, она может входить в соответствующий пакет. Если времени недостаточно, рекомендуется более крупный пакет или индивидуальный расчёт.', packageMiniList:'Отдельные мелкие задачи или 1–2 короткие работы на месте.', packageStandardList:'Несколько небольших задач за один визит или стандартная работа среднего объёма.', packageDayList:'Несколько типовых небольших задач за день или чётко ограниченный выезд до 6 часов работы.', packageWorkTitle:'Типовые работы, которые — в зависимости от объёма — могут входить в пакеты', packageNotTitle:'Что не входит в пакеты', serviceAreaLead:'Handwerker & Blitz гибко работает по региону Нижний Рейн и Рейнланд.', analyticsNotice:'По умолчанию аналитика с cookies и трекингом не включена.', consentBannerText:'Сайт использует только технически необходимые функции хранения. Необязательная аналитика загружается только после вашего согласия.', consentAccept:'Принять всё', consentReject:'Только необходимое', consentSettings:'Настройки', consentManage:'Настройки конфиденциальности', consentTitle:'Настройки конфиденциальности', consentIntro:'Здесь можно выбрать, разрешать ли загрузку необязательной аналитики. Необходимые функции для языка, темы и сохранения выбора остаются активными.', consentNecessary:'Необходимое', consentNecessaryDesc:'Базовые функции сайта, отображение, язык и ваш выбор конфиденциальности.', consentAnalytics:'Необязательная аналитика', consentAnalyticsDesc:'Щадящая аналитика посещаемости только если она позже будет активирована в проекте.', consentExternal:'Внешние сервисы', consentExternalDesc:'Резерв для будущих карт, видео или других внешних встраиваний.', consentSave:'Сохранить выбор', consentSaved:'Настройки сохранены', packageMiniName:'Mini', packageStandardName:'Standard', packageDayName:'День', packageHour2:'до 2 часов', packageHour4:'до 4 часов', packageHour6:'до 6 часов', portfolioEmpty:'Подходящих проектов пока не найдено.'
    },
    en: {
      htmlLang:'en', brandTag:'Clean. On time. Reliable.', navHome:'Home', navServices:'Services', navQuick:'Quick price', navPortfolio:'Portfolio', navAbout:'About', navContact:'Contact', navImpressum:'Impressum', navDatenschutz:'Privacy', chooseLang:'Language', chooseTheme:'Theme', themeLight:'Light', themeDark:'Dark', themeSystem:'System', ctaWhatsapp:'WhatsApp', ctaCall:'Call', ctaRequest:'Send request', ctaPrice:'Calculate price', ctaBack:'Back', ctaPhotos:'Send photos via WhatsApp', mobileBarText:'Fast contact', hoursLabel:'Opening hours', areaLabel:'Service area', replyLabel:'Reply time', replyText:'Usually within 2–6 hours', laborOnly:'All prices refer to labor only. Materials are not included and charged separately with receipts.', travel:'Travel charge: 0.40 €/km depending on distance.', priceSafety:'Larger projects are quoted individually after description, photos or an on-site visit.', reviewsBtn:'Google reviews', noReviewsTitle:'Reviews', noReviewsText:'Real reviews will be added later. A Google Business link slot is already prepared.', breadcrumbHome:'Home', whyBrandTitle:'Why customers choose Handwerker & Blitz', faqTitle:'Frequently asked questions', faqAreaQ:'Where do you work?', faqAreaA:'Around Viersen, Krefeld, Mönchengladbach, Düsseldorf, Neuss and usually within about 50 km. Farther distances by arrangement.', faqMaterialQ:'Are materials included?', faqMaterialA:'No. All prices refer to labor only. Materials are charged separately with receipts.', faqReplyQ:'How quickly do you reply?', faqReplyA:'Usually within 2 to 6 hours during working hours.', faqWhatsappQ:'Can I send photos?', faqWhatsappA:'Yes. Send the request via the form first, then photos directly via WhatsApp.', faqPartnerQ:'What about electrical or complex plumbing work?', faqPartnerA:'Those jobs are not carried out directly. Qualified partner companies can be coordinated when needed.', footerCopy:'Handyman service for installation, small repairs, painting, wallpaper, flooring, doors, trims and garden help.', serviceKitchen:'Kitchen installation', serviceFurniture:'Furniture assembly', serviceFloor:'Laminate / vinyl / flooring', serviceTrim:'Doors & trims', servicePaint:'Painting, wallpaper & walls', serviceRepairs:'Small repairs', serviceGarden:'Garden help', all:'All', kitchen:'Kitchen', furniture:'Furniture', floor:'Floor', montage:'Installation', doors:'Doors & trims', repairs:'Repairs', garden:'Garden', before:'Before', after:'After', whatInfluences:'What affects the price?', includedTitle:'Typical small jobs', notIncludedTitle:'Not included', copyCalc:'Copy estimate', copySuccess:'Estimate copied', sendCalcWhats:'Send estimate via WhatsApp', leaveRequest:'Send request', resultApprox:'Guide price', exactAfter:'The exact price is confirmed after description, photos or an on-site visit.', formName:'Name', formCity:'City', formPhone:'Phone', formService:'Service', formDesc:'Description', formWhen:'Preferred date / timeframe', formAddress:'Address', formConsent:'I have read the privacy policy and agree to the processing of my data for handling this request.', formSubmit:'Send request', formWhatsapp:'Open in WhatsApp', formSuccess:'Thanks, we will get back to you soon. If you have photos, you can send them directly via WhatsApp.', formErrorsShort:'Please fill in all required fields.', formErrorsDesc:'Please enter at least 10 characters in the description.', formErrorsConsent:'Please accept the privacy policy first.', formCooldown:'Please wait a moment before sending again.', formSending:'Sending ...', requestPrefix:'Hello, I would like to send a request.', quickSelectTitle:'Choose a service', quickReset:'Start over', openMenu:'Open menu', closeMenu:'Close menu', packageTitle:'Time packages for typical small jobs', packageLead:'The packages are designed for typical smaller standard jobs. What matters is not the label of the task, but the actual workload and time needed on site.', packageExplain:'If the task can be completed within the booked time frame, it can fall under the chosen package. If more time is likely needed, a larger package or an individual quote is recommended.', packageMiniList:'Single small jobs or 1–2 short tasks on site.', packageStandardList:'Several small tasks in one visit or one mid-sized standard job.', packageDayList:'Several typical small jobs in one day or one clearly limited standard workday.', packageWorkTitle:'Typical jobs that may fall under the packages depending on workload', packageNotTitle:'What is not included in the packages', serviceAreaLead:'Handwerker & Blitz works flexibly across the Lower Rhine and Rhineland area.', analyticsNotice:'No cookie-based analytics or tracking is enabled by default.', consentBannerText:'This website uses only technically necessary storage functions. Optional analytics will only load after your consent.', consentAccept:'Accept all', consentReject:'Necessary only', consentSettings:'Settings', consentManage:'Privacy settings', consentTitle:'Privacy settings', consentIntro:'Here you can choose whether optional analytics may be loaded. Necessary storage for language, theme and your privacy choice remains active.', consentNecessary:'Necessary', consentNecessaryDesc:'Core website functions, display, language and your privacy choice.', consentAnalytics:'Optional analytics', consentAnalyticsDesc:'Privacy-friendly audience analytics only if it is activated later in the project.', consentExternal:'External content', consentExternalDesc:'Reserved for future maps, videos or other embedded external services.', consentSave:'Save settings', consentSaved:'Settings saved', packageMiniName:'Mini', packageStandardName:'Standard', packageDayName:'Day', packageHour2:'up to 2 hours', packageHour4:'up to 4 hours', packageHour6:'up to 6 hours', portfolioEmpty:'No matching projects found yet.'
    }
  };

  const NAV_ITEMS = [
    ['home', 'navHome', PATHS.home],
    ['services', 'navServices', PATHS.services],
    ['quick-price', 'navQuick', PATHS.quick],
    ['portfolio', 'navPortfolio', PATHS.portfolio],
    ['about', 'navAbout', PATHS.about],
    ['contact', 'navRequest', PATHS.contact]
  ];

  const SERVICE_PAGES = ['kuechenmontage','moebelmontage','boden','tueren-leisten','malerarbeiten-tapeten','reparaturen','gartenhilfe'];
  const pageSection = SERVICE_PAGES.includes(PAGE_ID) ? 'services' : PAGE_ID;

  const QUICK_PRICE = {
    furniture: {labelKey:'serviceFurniture', base:85, q:[{key:'count',text:{de:'Wie viele Möbelstücke?',ru:'Сколько предметов мебели?',en:'How many furniture items?'},options:[['1',0],['2',25],['3-4',60],['5+',120]]},{key:'type',text:{de:'Wie aufwendig ist die Montage?',ru:'Насколько сложная сборка?',en:'How complex is the assembly?'},options:[['einfach',0],['mittel',30],['komplex',70]]},{key:'wall',text:{de:'Mit Wandbefestigung?',ru:'Нужны настенные крепления?',en:'Need wall fixing?'},options:[['nein',0],['ja',25]]},{key:'old',text:{de:'Altmöbel abbauen?',ru:'Нужно разобрать старую мебель?',en:'Need old furniture disassembly?'},options:[['nein',0],['ja',35]]}], factors:{de:['Anzahl und Größe der Möbel','Wandbefestigungen','Demontage alter Teile','Zugänglichkeit und Parksituation'],ru:['Количество и размер мебели','Настенные крепления','Разборка старых элементов','Доступ и парковка'],en:['Number and size of items','Wall fixings','Disassembly of old parts','Access and parking']}},
    kitchen: {labelKey:'serviceKitchen', base:150, q:[{key:'size',text:{de:'Wie groß ist die Küche?',ru:'Насколько большая кухня?',en:'How large is the kitchen?'},options:[['klein',0],['mittel',80],['groß',180]]},{key:'shape',text:{de:'Form / Anpassung?',ru:'Форма / подгонка?',en:'Shape / adjustment?'},options:[['gerade',0],['L-Form',70],['mehr Anpassung',140]]},{key:'old',text:{de:'Alte Küche demontieren?',ru:'Нужно демонтировать старую кухню?',en:'Need old kitchen removal?'},options:[['nein',0],['ja',80]]},{key:'top',text:{de:'Arbeitsplatte / Zuschnitte?',ru:'Столешница / подрезка?',en:'Worktop / cutting?'},options:[['einfach',30],['mehrere Zuschnitte',90]]}], factors:{de:['Arbeitsaufwand statt Kaufpreis der Küche','Zuschnitte und Anpassungen','Demontage alter Teile','Anzahl der Schränke und Geräte'],ru:['Объём работ, а не стоимость кухни','Подрезка и подгонка','Демонтаж старых элементов','Количество шкафов и техники'],en:['Workload, not purchase price of the kitchen','Cutting and adjustments','Removal of old parts','Number of cabinets and appliances']}},
    floor: {labelKey:'serviceFloor', base:120, q:[{key:'sqm',text:{de:'Wie groß ist die Fläche?',ru:'Какая площадь?',en:'How large is the area?'},options:[['bis 10 m²',0],['10–20 m²',60],['20–35 m²',130],['35+ m²',220]]},{key:'type',text:{de:'Welcher Boden?',ru:'Какой пол?',en:'Which floor type?'},options:[['Laminat',0],['Klickvinyl',20],['gemischt',40]]},{key:'old',text:{de:'Altbelag entfernen?',ru:'Нужно снимать старое покрытие?',en:'Remove old covering?'},options:[['nein',0],['ja',80]]},{key:'trim',text:{de:'Sockelleisten mitmachen?',ru:'Нужны плинтусы?',en:'Include skirting boards?'},options:[['nein',0],['ja',45]]}], factors:{de:['Fläche und Zuschnittaufwand','Untergrund und Vorbereitung','Sockelleisten und Übergänge','Entsorgung alter Beläge'],ru:['Площадь и объём подрезки','Основание и подготовка','Плинтусы и переходы','Утилизация старого покрытия'],en:['Area and cutting effort','Subfloor and preparation','Skirting boards and transitions','Disposal of old covering']}},
    trim: {labelKey:'serviceTrim', base:85, q:[{key:'job',text:{de:'Was soll gemacht werden?',ru:'Что нужно сделать?',en:'What should be done?'},options:[['Tür einstellen',0],['Schloss / Griff',20],['Leisten',30],['kombiniert',60]]},{key:'count',text:{de:'Wie viele Positionen?',ru:'Сколько позиций?',en:'How many items?'},options:[['1',0],['2',20],['3+',50]]},{key:'adapt',text:{de:'Sind Anpassungen nötig?',ru:'Нужна подгонка?',en:'Need adjustment?'},options:[['einfach',0],['mittel',25],['mehr Aufwand',60]]}], factors:{de:['Anzahl der Türen oder Leisten','Zustand des Bestands','Beschläge, Schlösser, Anpassung','Material und Maße'],ru:['Количество дверей или планок','Состояние существующих элементов','Фурнитура, замки, подгонка','Материал и размеры'],en:['Number of doors or trims','Condition of existing parts','Hardware, locks, adjustment','Material and dimensions']}},
    paint: {labelKey:'servicePaint', base:85, q:[{key:'kind',text:{de:'Welche Arbeit?',ru:'Какая работа нужна?',en:'What kind of work is needed?'},options:[['Akzentwand / Teilfläche',0],['kleiner Raum streichen',45],['Tapeten wechseln',70],['mit Wandreparatur',95]]},{key:'area',text:{de:'Wie groß ist der Bereich?',ru:'Насколько большая площадь?',en:'How large is the area?'},options:[['klein',0],['mittel',35],['größer',80]]},{key:'prep',text:{de:'Welche Vorbereitung ist nötig?',ru:'Какая подготовка нужна?',en:'What preparation is needed?'},options:[['kaum Vorbereitung',0],['lokale Spachtelung',25],['Tapeten entfernen',55]]},{key:'colors',text:{de:'Wie viele Farben?',ru:'Сколько цветов?',en:'How many colours?'},options:[['eine Farbe',0],['Akzentfarbe',20],['mehrere Farben',40]]}], factors:{de:['Fläche und Untergrund','Tapeten entfernen oder neu tapezieren','Spachteln, Schleifen und lokale Ausbesserungen','Anzahl der Farben und Abklebearbeiten'],ru:['Площадь и состояние основания','Снятие или поклейка обоев','Шпаклёвка, шлифовка и локальное восстановление','Количество цветов и объём заклейки'],en:['Area and wall condition','Wallpaper removal or new wallpaper','Filling, sanding and local wall repair','Number of colours and masking work']}},
    repairs: {labelKey:'serviceRepairs', base:85, q:[{key:'amount',text:{de:'Wie viele kleine Aufgaben?',ru:'Сколько мелких задач?',en:'How many small tasks?'},options:[['1',0],['2-3',30],['4+',80]]},{key:'kind',text:{de:'Welche Art?',ru:'Какого типа?',en:'Which type?'},options:[['Montage / Befestigung',0],['Mischung',25],['mit Nacharbeit',50]]},{key:'access',text:{de:'Besondere Erschwernis?',ru:'Есть усложняющие факторы?',en:'Any complication?'},options:[['nein',0],['ja',35]]}], factors:{de:['Art und Anzahl der Einzelaufgaben','Zugänglichkeit und Zustand','Zusatzmaterial und Befestigungen','Kombination verschiedener Arbeiten'],ru:['Тип и количество отдельных задач','Доступ и состояние','Дополнительный материал и крепёж','Комбинация разных работ'],en:['Type and number of tasks','Access and condition','Extra material and fixings','Combination of different jobs']}},
    garden: {labelKey:'serviceGarden', base:85, q:[{key:'size',text:{de:'Wie groß ist der Bereich?',ru:'Насколько большой участок?',en:'How large is the area?'},options:[['klein',0],['mittel',35],['größer',80]]},{key:'job',text:{de:'Welche Arbeit?',ru:'Какая работа?',en:'Which job?'},options:[['Laub / Ordnung',0],['Rückschnitt leicht',25],['mehrere Aufgaben',60]]},{key:'waste',text:{de:'Mit Abtransport?',ru:'Нужен вывоз?',en:'Need disposal transport?'},options:[['nein',0],['ja',60]]}], factors:{de:['Fläche und Zugang','Grünschnitt und Entsorgung','Jahreszeit und Wetter','Anzahl der Einzelschritte'],ru:['Площадь и доступ','Обрезка и вывоз','Сезон и погода','Количество этапов работы'],en:['Area and access','Cuttings and disposal','Season and weather','Number of work steps']}}
  };

  const packageWorks = {de:['Aufbau kleiner und mittelgroßer Möbelstücke','Montage von Nachttischen, kleinen Kommoden, Beistelltischen oder Schuhschränken','Befestigung von Wandregalen, Spiegeln, Garderoben oder Wanddekoration','Montage von Gardinenstangen, Vorhangschienen oder einfachen Sichtschutzlösungen','kleinere Anpassungen an Schranktüren, Griffen, Scharnieren oder Beschlägen','Nachziehen, Richten oder Befestigen locker gewordener Möbelteile','kleinere Arbeiten an Sockelleisten, Abschlussleisten oder Übergangsleisten','Hilfe bei typischen Aufgaben nach Einzug oder Umzug','Austausch einfacher Türgriffe, Schrankgriffe und ähnlicher Beschläge','Austausch einfacher Schlösser oder Zylindereinheiten ohne umfangreiche Anpassung','kleinere haushaltsnahe Reparaturen ohne Eingriff in zulassungspflichtige Gewerke','leichte Gartenhilfe wie Laub sammeln, kleine Ordnung oder leichte Rückschnittarbeiten','kleine Malerarbeiten, farbige Akzentwände und punktuelle Ausbesserungen','Tapeten entfernen oder neu tapezieren im kleineren, klar abgestimmten Umfang'], ru:['сборка небольшой и средней мебели','сборка прикроватных тумб, небольших комодов, маленьких столиков или обувных шкафчиков','крепление настенных полок, зеркал, вешалок или настенного декора','установка карнизов, направляющих для штор или простых систем занавесей','мелкая регулировка дверей шкафов, ручек, петель и фурнитуры','подтяжка, выравнивание и закрепление расшатавшихся элементов мебели','мелкие работы с плинтусами, завершающими и переходными планками','помощь с типичными задачами после переезда или заселения','замена простых дверных и мебельных ручек и похожей фурнитуры','замена простых замков или цилиндров без сложной переделки','мелкий бытовой ремонт без вмешательства в лицензируемые виды работ','лёгкая помощь в саду: листья, наведение порядка, лёгкая подрезка','небольшие малярные работы, акцентные стены и локальные подкраски','снятие старых обоев и поклейка новых обоев в небольшом заранее согласованном объёме'], en:['assembly of small and medium-size furniture','assembly of bedside units, small chests, side tables or shoe cabinets','fixing wall shelves, mirrors, coat racks or wall decor','installing curtain rods, rails or simple privacy solutions','minor adjustments to cabinet doors, handles, hinges and hardware','tightening, aligning or securing loose furniture parts','small work on skirting, finishing or transition trims','help with typical tasks after moving in','replacement of simple door handles, furniture handles and similar fittings','replacement of simple locks or cylinders without major modification','small household repairs without work on licensed trades','light garden help such as leaf collection, tidying and light trimming','small painting jobs, coloured accent walls and local touch-ups','removing old wallpaper and hanging new wallpaper within a smaller clearly agreed scope']};
  const packageNotIncluded = {de:['komplette Küchenmontagen','Verlegung großer Laminat- oder Vinylflächen','Tapezierarbeiten oder komplette Wand- und Raumgestaltung','größere Malerarbeiten und komplette Zimmer','umfangreiche Spachtel-, Schleif- oder Vorbereitungsarbeiten','komplexe Demontage- und Umbauarbeiten','Montage großer oder besonders komplexer Schranksysteme ohne Abstimmung','aufwendige Zuschnitte, Sonderanfertigungen oder Maßlösungen','Arbeiten an festen Elektroinstallationen','komplexe Sanitärarbeiten, Heizungsarbeiten oder Gasarbeiten','Dacharbeiten, statisch relevante Arbeiten oder meisterpflichtige Gewerke','Material-, Entsorgungs-, Liefer-, Transport- und Anfahrtskosten'], ru:['полная установка кухни','укладка больших площадей ламината или винила','поклейка обоев и полное оформление стен или комнат','крупные малярные работы и полная покраска комнат','объёмные шпаклёвочные, шлифовальные и подготовительные работы','сложный демонтаж и переделка','монтаж больших или очень сложных шкафных систем без согласования','сложная подгонка, распил и нестандартные решения','работы со стационарной электрикой','сложная сантехника, отопление и газ','кровельные, конструктивные и требующие Meisterpflicht работы','стоимость материалов, утилизации, доставки, транспорта и выезда'], en:['complete kitchen installations','laying large laminate or vinyl areas','wallpapering or complete room finishing','larger painting jobs and complete rooms','extensive filling, sanding or preparation work','complex demolition and conversion work','assembly of large or highly complex wardrobe systems without prior approval','advanced cutting, custom-made or special-size solutions','work on fixed electrical installations','complex plumbing, heating or gas work','roofing, structural or meisterpflicht trades','material, disposal, delivery, transport and travel costs']};

  const t = (key, lang = document.documentElement.dataset.lang || langSession.get('de')) => {
    if (PAGE_I18N[lang] && PAGE_I18N[lang][key] !== undefined) return PAGE_I18N[lang][key];
    if (I18N[lang] && I18N[lang][key] !== undefined) return I18N[lang][key];
    return key;
  };

  function renderShell() {
    const headerHost = document.querySelector('[data-site-header]');
    const footerHost = document.querySelector('[data-site-footer]');
    const mobileHost = document.querySelector('[data-mobile-cta]');
    const breadcrumbHost = document.querySelector('[data-breadcrumbs]');

    if (headerHost) {
      headerHost.innerHTML = `<header class="site-header"><div class="shell"><div class="topbar"><a class="brand" href="${PATHS.home}"><span class="logo-wrap logo-wrap--brand"><img src="${ROOT}images/branding/logo-full.png" alt="Handwerker & Blitz logo"></span><span class="brand-copy"><strong>${CONFIG.brand || 'Handwerker & Blitz'}</strong><small data-i18n="brandTag"></small></span></a><nav class="nav-desktop">${NAV_ITEMS.map(([id, key, href]) => `<a class="${pageSection===id?'is-active':''}" href="${href}" data-i18n="${key}"></a>`).join('')}</nav><div class="header-actions"><div class="switcher desktop-only"><label class="sr-only" for="langSelect" data-i18n="chooseLang"></label><select id="langSelect" data-lang-switch><option value="de">DE</option><option value="ru">RU</option><option value="en">EN</option></select></div><button class="theme-toggle" type="button" data-theme-toggle aria-label="theme"><span class="theme-icon">◐</span></button><button class="menu-toggle mobile-only" type="button" data-menu-toggle aria-expanded="false">☰ <span class="sr-only" data-i18n="openMenu"></span></button></div></div><div class="nav-mobile" data-mobile-nav hidden><div class="mobile-panel"><div class="mobile-controls"><div class="switcher"><label class="sr-only" for="langSelectMobile" data-i18n="chooseLang"></label><select id="langSelectMobile" data-lang-switch><option value="de">DE</option><option value="ru">RU</option><option value="en">EN</option></select></div><button class="theme-toggle" type="button" data-theme-toggle>◐</button></div><nav class="mobile-links">${NAV_ITEMS.map(([id, key, href]) => `<a class="${pageSection===id?'is-active':''}" href="${href}" data-i18n="${key}"></a>`).join('')}<a class="mobile-legal" href="${PATHS.impressum}" data-i18n="navImpressum"></a><a class="mobile-legal" href="${PATHS.datenschutz}" data-i18n="navDatenschutz"></a><button type="button" class="link-button mobile-legal" data-consent-open data-i18n="consentManage"></button></nav><div class="mobile-cta-row"><a class="btn btn-primary" href="https://wa.me/${CONFIG.phoneHref}?text=${encodeURIComponent(CONFIG.requestPrefix || 'Hallo')}" target="_blank" rel="noopener" data-track="whatsapp" data-i18n="ctaWhatsapp"></a><a class="btn" href="tel:+${CONFIG.phoneHref}" data-track="call" data-i18n="ctaCall"></a></div></div></div></div></header>`;
    }

    if (breadcrumbHost) {
      const pageLabel = document.body.dataset.breadcrumbKey ? t(document.body.dataset.breadcrumbKey) : (document.body.dataset.breadcrumb || '').trim();
      const parent = document.body.dataset.parent || '';
      const parentHref = parent === 'services' ? PATHS.services : parent === 'legal' ? PATHS.impressum : '';
      const parentTextKey = parent === 'services' ? 'navServices' : parent === 'legal' ? 'navImpressum' : '';
      const showBack = PAGE_ID !== 'home' && (parent || pageLabel);
      breadcrumbHost.innerHTML = `<div class="breadcrumbs shell ${showBack ? '' : 'is-home'}">${showBack ? `<button type="button" class="back-link" data-go-back><span>←</span> <span data-i18n="ctaBack"></span></button>` : '<span></span>'}<nav aria-label="Breadcrumb"><a href="${PATHS.home}" data-i18n="breadcrumbHome"></a>${parent ? `<span> / </span><a href="${parentHref}" data-i18n="${parentTextKey}"></a>` : ''}${pageLabel ? `<span> / </span><span>${pageLabel}</span>` : ''}</nav></div>`;
    }

    if (footerHost) {
      footerHost.innerHTML = `<footer class="site-footer"><div class="shell footer-grid"><div><a class="brand brand-footer" href="${PATHS.home}"><span class="logo-wrap logo-wrap--brand"><img src="${ROOT}images/branding/logo-full.png" alt="Handwerker & Blitz logo"></span><span class="brand-copy"><strong>${CONFIG.brand || 'Handwerker & Blitz'}</strong><small data-i18n="brandTag"></small></span></a><p data-i18n="footerCopy"></p></div><div><h3 data-i18n="areaLabel"></h3><p data-service-area></p><h3 data-i18n="hoursLabel"></h3><p data-hours></p></div><div><h3 data-i18n="footerContact"></h3><p><a href="tel:+${CONFIG.phoneHref}">${CONFIG.phoneDisplay}</a><br><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></p><div class="button-row"><a class="btn btn-primary" href="https://wa.me/${CONFIG.phoneHref}" target="_blank" rel="noopener" data-track="whatsapp" data-i18n="ctaWhatsapp"></a><a class="btn" href="${PATHS.contact}" data-track="request" data-i18n="ctaRequest"></a></div></div></div><div class="shell footer-bottom"><nav><a href="${PATHS.contact}" data-i18n="navContact"></a><a href="${PATHS.impressum}" data-i18n="navImpressum"></a><a href="${PATHS.datenschutz}" data-i18n="navDatenschutz"></a><button type="button" class="link-button" data-consent-open data-i18n="consentManage"></button></nav><small>© ${new Date().getFullYear()} ${CONFIG.brand || 'Handwerker & Blitz'}</small></div></footer>`;
    }

    if (mobileHost) {
      mobileHost.innerHTML = `<div class="mobile-cta-bar"><a class="mini mini-whatsapp" href="https://wa.me/${CONFIG.phoneHref}" target="_blank" rel="noopener" data-track="whatsapp"><span class="mini-icon">💬</span><span class="mini-label" data-i18n="ctaWhatsapp"></span></a><a class="mini mini-call" href="tel:+${CONFIG.phoneHref}" data-track="call"><span class="mini-icon">📞</span><span class="mini-label" data-i18n="ctaCall"></span></a><a class="mini mini-request is-accent" href="${PATHS.contact}" data-track="request"><span class="mini-icon">✉️</span><span class="mini-label" data-i18n="ctaRequest"></span></a></div>`;
    }

    document.querySelectorAll('[data-service-area]').forEach(el => el.textContent = CONFIG.area?.de || '');
    document.querySelectorAll('[data-hours]').forEach(el => el.textContent = CONFIG.hours?.de || '');
  }

  function applyLanguage(lang) {
    if (!LANGS.includes(lang)) lang = 'de';
    document.documentElement.dataset.lang = lang;
    document.documentElement.lang = I18N[lang].htmlLang;
    langSession.set(lang);
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n, lang); });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml, lang); });
    document.querySelectorAll('[data-service-area]').forEach(el => el.textContent = CONFIG.area?.[lang] || CONFIG.area?.de || '');
    document.querySelectorAll('[data-hours]').forEach(el => el.textContent = CONFIG.hours?.[lang] || CONFIG.hours?.de || '');
    document.querySelectorAll('[data-lang-switch]').forEach(sel => sel.value = lang);
    document.querySelectorAll('[data-page-i18n]').forEach(el => { el.textContent = t(el.dataset.pageI18n, lang); });
    document.querySelectorAll('[data-page-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.pageI18nHtml, lang); });
    document.querySelectorAll('[data-service-option]').forEach(el => { el.textContent = t(el.dataset.serviceOption, lang); });
    document.querySelectorAll('[data-dynamic-title]').forEach(el => { const base = el.dataset.dynamicTitle; if (base) document.title = `${base} – Handwerker & Blitz`; });
    updateDynamicContent();
    hydrateReviewLinks();
  }

  function applyTheme(theme) {
    const resolved = theme === 'light' || theme === 'dark' ? theme : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.dataset.theme = resolved;
    storage.set('site-theme', theme);
  }

  function initSwitchers() {
    document.addEventListener('change', e => { if (e.target.matches('[data-lang-switch]')) applyLanguage(e.target.value); });
    document.addEventListener('click', e => {
      const toggle = e.target.closest('[data-theme-toggle]');
      if (toggle) {
        const current = storage.get('site-theme', 'system');
        const next = current === 'dark' ? 'light' : current === 'light' ? 'system' : 'dark';
        applyTheme(next);
      }
      const menu = e.target.closest('[data-menu-toggle]');
      if (menu) {
        const nav = document.querySelector('[data-mobile-nav]');
        const expanded = menu.getAttribute('aria-expanded') === 'true';
        menu.setAttribute('aria-expanded', String(!expanded));
        if (nav) nav.hidden = expanded;
      }
      const back = e.target.closest('[data-go-back]');
      if (back) {
        if (window.history.length > 1) window.history.back(); else window.location.href = PATHS.home;
      }
    });
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => { if (storage.get('site-theme', 'system') === 'system') applyTheme('system'); });
  }

  function initReveal() {
    if (window.innerWidth < 992 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('reduced-motion');
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver((entries) => entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('in-view'); }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }


  function revealNow(scope) {
    const root = scope && scope.querySelectorAll ? scope : document;
    root.querySelectorAll('.reveal').forEach(el => el.classList.add('in-view'));
  }

  function initAnalytics() {
    const a = CONFIG.analytics || {};
    if (!a.enabled || !a.provider || !a.scriptUrl) return;
    const script = document.createElement('script');
    script.defer = true; script.src = a.scriptUrl;
    if (a.provider === 'umami' && a.websiteId) script.dataset.websiteId = a.websiteId;
    if (a.provider === 'plausible' && a.domain) script.dataset.domain = a.domain;
    document.head.appendChild(script);
  }

  function maybeLoadAnalytics() {
    const a = CONFIG.analytics || {};
    const consent = getConsent();
    if (a.enabled && consent.analytics) loadAnalytics();
  }

  function track(eventName) {
    const a = CONFIG.analytics || {};
    if (!a.enabled || !getConsent().analytics) return;
    try { if (window.umami) window.umami.track(eventName); if (window.plausible) window.plausible(eventName); } catch {}
  }
  function initTrackedClicks() { document.addEventListener('click', e => { const target = e.target.closest('[data-track]'); if (target) track(`cta_${target.dataset.track}`); }); }

  function buildWhatsAppUrl(data, lang='de') {
    const lines = [t('requestPrefix', lang), `Name: ${data.name || ''}`, `${t('formCity', lang)}: ${data.city || ''}`, `${t('formPhone', lang)}: ${data.phone || ''}`, `${t('formService', lang)}: ${data.service || ''}`, `${t('formDesc', lang)}: ${data.description || ''}`];
    if (data.timeframe) lines.push(`${t('formWhen', lang)}: ${data.timeframe}`);
    if (data.address) lines.push(`${t('formAddress', lang)}: ${data.address}`);
    return `https://wa.me/${CONFIG.phoneHref}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  function initContactForm() {
    const form = document.querySelector('[data-contact-form]');
    if (!form) return;
    const consent = form.querySelector('[name="consent"]');
    const submit = form.querySelector('[type="submit"]');
    const feedback = form.querySelector('[data-form-feedback]');
    const success = form.querySelector('[data-form-success]');
    const whatsappBtn = form.querySelector('[data-form-whatsapp]');
    let lastSubmit = 0;
    const setSubmitState = () => { submit.disabled = !consent.checked; };
    consent.addEventListener('change', setSubmitState); setSubmitState();
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const lang = document.documentElement.dataset.lang || 'de';
      feedback.textContent = ''; success.hidden = true;
      const data = new FormData(form);
      if ((data.get('_gotcha') || '').toString().trim()) return;
      if (!consent.checked) { feedback.textContent = t('formErrorsConsent', lang); return; }
      const required = ['name','city','phone','service','description'];
      if (required.some(k => !(data.get(k) || '').toString().trim())) { feedback.textContent = t('formErrorsShort', lang); return; }
      if ((data.get('description') || '').toString().trim().length < 10) { feedback.textContent = t('formErrorsDesc', lang); return; }
      const now = Date.now(); if (now - lastSubmit < 15000) { feedback.textContent = t('formCooldown', lang); return; }
      lastSubmit = now; submit.disabled = true; const oldLabel = submit.textContent; submit.textContent = t('formSending', lang);
      try {
        const payload = { name:data.get('name'), city:data.get('city'), phone:data.get('phone'), service:data.get('service'), description:data.get('description'), timeframe:data.get('timeframe') || '', address:data.get('address') || '', language:lang, _subject:`Website-Anfrage: ${data.get('service')}`, page:window.location.href };
        const response = await fetch(CONFIG.formspree, { method:'POST', headers:{'Accept':'application/json','Content-Type':'application/json'}, body:JSON.stringify(payload) });
        if (!response.ok) throw new Error('submit failed');
        success.hidden = false; success.textContent = t('formSuccess', lang); whatsappBtn.hidden = false; whatsappBtn.href = buildWhatsAppUrl(payload, lang); form.reset(); setSubmitState(); track('form_submit');
      } catch { feedback.textContent = lang === 'ru' ? 'Не удалось отправить форму. Попробуйте WhatsApp.' : lang === 'en' ? 'Form submission failed. Please try WhatsApp.' : 'Formular konnte nicht gesendet werden. Bitte WhatsApp verwenden.'; } finally { submit.textContent = oldLabel; submit.disabled = !consent.checked; }
    });
    const openBtn = form.querySelector('[data-open-whatsapp]');
    if (openBtn) openBtn.addEventListener('click', e => { e.preventDefault(); const f = new FormData(form); window.open(buildWhatsAppUrl({ name:f.get('name'), city:f.get('city'), phone:f.get('phone'), service:f.get('service'), description:f.get('description'), timeframe:f.get('timeframe'), address:f.get('address') }, document.documentElement.dataset.lang || 'de'), '_blank'); });
  }

  function renderQuickResult(current, state, lang) {
    const answered = current.q.every(q => state.answers[q.key]);
    if (!answered) return `<div class="card muted-card"><p>${t('exactAfter', lang)}</p></div>`;
    let total = current.base; current.q.forEach(q => { const pair = q.options.find(([label]) => label === state.answers[q.key]); if (pair) total += pair[1]; });
    const min = Math.max(current.base, total - 25); const max = total + 45;
    const text = `${t('resultApprox', lang)}: ${min}–${max} €\n${t('laborOnly', lang)}\n${t('travel', lang)}\n${t('priceSafety', lang)}`;
    return `<div class="card result-card"><div class="result-pill">${t('resultApprox', lang)}</div><div class="result-number">${min}–${max} €</div><p>${t('exactAfter', lang)}</p><div class="grid-2 compact-grid"><div><h3>${t('whatInfluences', lang)}</h3><ul>${current.factors[lang].map(item => `<li>${item}</li>`).join('')}</ul></div><div><h3>${t('notIncludedTitle', lang)}</h3><ul><li>${t('laborOnly', lang)}</li><li>${t('travel', lang)}</li></ul></div></div><div class="button-row"><button class="btn" type="button" data-copy-calc="${encodeURIComponent(text)}">${t('copyCalc', lang)}</button><a class="btn btn-primary" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.phoneHref}?text=${encodeURIComponent(text)}">${t('sendCalcWhats', lang)}</a><a class="btn" href="${PATHS.contact}">${t('leaveRequest', lang)}</a></div></div>`;
  }

  function initQuickPrice() {
    const host = document.querySelector('[data-quick-price]'); if (!host) return;
    let state = { service:'', answers:{} };
    const render = () => {
      const lang = document.documentElement.dataset.lang || 'de';
      const current = QUICK_PRICE[state.service];
      host.innerHTML = `<div class="wizard-layout"><aside class="wizard-sidebar card"><h2>${t('quickSelectTitle', lang)}</h2><div class="service-list">${Object.entries(QUICK_PRICE).map(([key, cfg]) => `<button class="service-option ${state.service===key?'is-active':''}" data-service-pick="${key}" type="button">${t(cfg.labelKey, lang)}</button>`).join('')}</div><button type="button" class="btn btn-ghost" data-quick-reset>${t('quickReset', lang)}</button></aside><section class="wizard-main">${!current ? `<div class="card"><h3>${t('quickSelectTitle', lang)}</h3><p>${t('priceSafety', lang)}</p></div>` : `<div class="card"><div class="section-head no-wrap"><div><span class="badge">${t(current.labelKey, lang)}</span><h2>${t(current.labelKey, lang)}</h2></div><button type="button" class="btn btn-ghost" data-quick-reset>${t('quickReset', lang)}</button></div><div class="wizard-questions">${current.q.map(q => `<fieldset class="question-block"><legend>${q.text[lang]}</legend><div class="option-row">${q.options.map(([label]) => `<button type="button" class="option-chip ${state.answers[q.key]===label?'is-active':''}" data-answer="${q.key}" data-value="${label}">${label}</button>`).join('')}</div></fieldset>`).join('')}</div></div>${renderQuickResult(current, state, lang)}`}</section></div>`;
    };
    host.addEventListener('click', async e => {
      const pick = e.target.closest('[data-service-pick]'); if (pick) { state.service = pick.dataset.servicePick; state.answers = {}; render(); }
      const answer = e.target.closest('[data-answer]'); if (answer) { state.answers[answer.dataset.answer] = answer.dataset.value; render(); }
      if (e.target.closest('[data-quick-reset]')) { state = { service:'', answers:{} }; render(); }
      const copy = e.target.closest('[data-copy-calc]'); if (copy) { await navigator.clipboard.writeText(decodeURIComponent(copy.dataset.copyCalc)); copy.textContent = t('copySuccess', document.documentElement.dataset.lang || 'de'); setTimeout(() => copy.textContent = t('copyCalc', document.documentElement.dataset.lang || 'de'), 1500); }
    });
    window.addEventListener('languagechange-internal', render); render();
  }

  function normalizeCategory(cat, lang='de') {
    const map = {'Küche':'kitchen','Möbel':'furniture','Boden':'floor','Montage':'montage','Türen & Leisten':'doors','Malerarbeiten & Tapeten':'paint','Reparaturen':'repairs','Garten':'garden','Покраска, обои и стены':'paint','Painting, wallpaper & walls':'paint','Kitchen':'kitchen','Furniture':'furniture','Floor':'floor','Installation':'montage','Doors & trims':'doors','Repairs':'repairs','Garden':'garden'};
    const key = map[cat] || map[(cat || '').trim()] || (cat || '').toLowerCase() || 'all';
    const labels = {de:{all:'Alle',kitchen:'Küche',furniture:'Möbel',floor:'Boden',montage:'Montage',doors:'Türen & Leisten',paint:'Malerarbeiten & Tapeten',repairs:'Reparaturen',garden:'Garten'},ru:{all:'Все',kitchen:'Кухня',furniture:'Мебель',floor:'Пол',montage:'Монтаж',doors:'Двери и плинтусы',paint:'Покраска, обои и стены',repairs:'Ремонт',garden:'Сад'},en:{all:'All',kitchen:'Kitchen',furniture:'Furniture',floor:'Floor',montage:'Installation',doors:'Doors & trims',paint:'Painting, wallpaper & walls',repairs:'Repairs',garden:'Garden'}};
    return { key, label: labels[lang][key] || cat };
  }


function buildPortfolioCases(items) {
  const groups = new Map();
  const cleanKey = (item) => {
    const path = (item.singleImage || '').split('/').pop().replace(/\.(jpg|jpeg|png|webp)$/i, '');
    return path
      .replace(/-\d{2}-(before|after)(-[a-z0-9]+)?$/i, '')
      .replace(/-(before|after)(-[a-z0-9]+)?$/i, '')
      .replace(/-(detail|overview|topview|sideview|closeup|gesamtansicht|total)$/i, '');
  };
  items.forEach((item) => {
    const key = cleanKey(item);
    if (!groups.has(key)) groups.set(key, {key, items:[], category:item.category, city:item.city, title:item.title, description:item.description});
    groups.get(key).items.push(item);
  });
  return Array.from(groups.values()).map(group => {
    const before = group.items.find(i => /vorher|before/i.test(i.title) || /-before/i.test(i.singleImage || ''));
    const after = group.items.find(i => /nachher|after/i.test(i.title) || /-after/i.test(i.singleImage || '')) || group.items[group.items.length - 1];
    const preview = after || before || group.items[0];
    return {
      key: group.key,
      category: group.category,
      city: group.city || preview.city || '',
      title: preview.title.replace(/\s*[–-]\s*(vorher|nachher|before|after).*$/i, ''),
      description: preview.description,
      beforeImage: before ? before.singleImage : '',
      afterImage: after ? after.singleImage : '',
      singleImage: preview.singleImage,
      hasCompare: !!(before && after)
    };
  });
}

function getHeroSlides(items) {
  const priority = ['after','overview','gesamt','detail','stairwell','topview'];
  const scored = items
    .map(item => {
      const src = (item.singleImage || item.afterImage || '').toLowerCase();
      let score = 0;
      if (/after/.test(src)) score += 50;
      if (/before/.test(src)) score -= 40;
      if (/detail/.test(src)) score -= 12;
      if (/overview|gesamt|stairwell/.test(src)) score += 10;
      if (/garten|akzentwand|zimmer-renovierung|treppe-renovierung|eingangstuer/.test(src)) score += 8;
      return {src: item.singleImage || item.afterImage, title: item.title, score};
    })
    .filter(item => item.src)
    .sort((a,b) => b.score - a.score);
  const uniq = [];
  const seen = new Set();
  scored.forEach(item => {
    if (!seen.has(item.src)) {
      seen.add(item.src);
      uniq.push(item);
    }
  });
  return uniq.slice(0, 12);
}

function openLightbox(item) {
  let modal = document.querySelector('.lightbox');
  if (!modal) {
    modal = document.createElement('div'); modal.className = 'lightbox';
    modal.innerHTML = `<div class="lightbox-panel"><button type="button" class="lightbox-close">×</button><div class="lightbox-media"></div><div class="lightbox-copy"><span class="badge"></span><h3></h3><p></p></div></div>`;
    document.body.appendChild(modal); modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.lightbox-close')) modal.classList.remove('is-open'); });
  }
  const lang = document.documentElement.dataset.lang || 'de';
  const media = modal.querySelector('.lightbox-media');
  if (item.hasCompare && item.beforeImage && item.afterImage) {
    media.innerHTML = `<div class="compare-grid"><figure><img src="${ROOT}${item.beforeImage}" alt="${t('before', lang)}"><figcaption>${t('before', lang)}</figcaption></figure><figure><img src="${ROOT}${item.afterImage}" alt="${t('after', lang)}"><figcaption>${t('after', lang)}</figcaption></figure></div>`;
  } else {
    media.innerHTML = `<img src="${ROOT}${item.afterImage || item.singleImage}" alt="${item.title}">`;
  }
  modal.querySelector('.badge').textContent = normalizeCategory(item.category, lang).label;
  modal.querySelector('h3').textContent = item.title;
  modal.querySelector('p').textContent = item.description[lang] || item.description.de;
  modal.classList.add('is-open');
}

async function initPortfolio() {
  const host = document.querySelector('[data-portfolio]');
  const teaser = document.querySelector('[data-featured-cases]');
  const heroSlider = document.querySelector('[data-hero-slider]');
  if (!host && !teaser && !heroSlider) return;
  let items = Array.isArray(window.PORTFOLIO_DATA) ? window.PORTFOLIO_DATA : [];
  if (!items.length) { try { items = await (await fetch(`${ROOT}portfolio/portfolio.json`)).json(); } catch {} }
  if (!items.length) return;
  const cases = buildPortfolioCases(items);
  const lightboxLookup = new Map(cases.flatMap(c => [[c.singleImage, c],[c.beforeImage, c],[c.afterImage, c]].filter(pair => pair[0])));
  const renderCards = (target, list, limit=0, mode='case') => {
    const lang = document.documentElement.dataset.lang || 'de';
    target.innerHTML = '';
    const shown = limit ? list.slice(0, limit) : list;
    if (!shown.length) { target.innerHTML = `<div class="card"><p>${t('portfolioEmpty', lang)}</p></div>`; return; }
    shown.forEach((item, idx) => {
      const cat = normalizeCategory(item.category, lang);
      const img = item.afterImage || item.singleImage;
      const compare = item.hasCompare ? `<span class="compare-tag">${t('before', lang)} / ${t('after', lang)}</span>` : '';
      const stageLabel = mode === 'item' ? (((item.singleImage || '').toLowerCase().includes('before')) ? t('before', lang) : ((item.singleImage || '').toLowerCase().includes('after') ? t('after', lang) : '')) : '';
      const stage = stageLabel ? `<span class="stage-tag">${stageLabel}</span>` : '';
      const card = document.createElement('article');
      card.className = 'portfolio-card reveal in-view';
      card.innerHTML = `<button type="button" class="portfolio-media" data-open-lightbox="${idx}"><img loading="lazy" src="${ROOT}${img}" alt="${item.title}">${compare}${stage}</button><div class="body"><div class="meta-line"><span class="badge">${cat.label}</span><span>${item.city}</span></div><h3>${item.title}</h3><p>${item.description[lang] || item.description.de}</p></div>`;
      target.appendChild(card);
    });
  };
  if (heroSlider) {
    const slides = getHeroSlides(items);
    if (slides.length) {
      heroSlider.innerHTML = slides.map((slide, i) => `<img class="hero-slide ${i===0?'is-active':''}" src="${ROOT}${slide.src}" alt="${slide.title}">`).join('');
      if (window.innerWidth > 860 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && slides.length > 1) {
        let active = 0;
        setInterval(() => {
          const imgs = heroSlider.querySelectorAll('.hero-slide');
          imgs[active]?.classList.remove('is-active');
          active = (active + 1) % imgs.length;
          imgs[active]?.classList.add('is-active');
        }, 4200);
      }
    }
  }
  if (teaser) { renderCards(teaser, cases, 6, 'case'); revealNow(teaser); }
  if (host) {
    const filters = ['all', ...new Set(items.map(i => normalizeCategory(i.category).key))];
    const filterHost = document.querySelector('[data-portfolio-filters]');
    let active = 'all';
    const doRender = () => {
      const lang = document.documentElement.dataset.lang || 'de';
      if (filterHost) filterHost.innerHTML = filters.map(key => `<button type="button" class="filter-chip ${active===key?'is-active':''}" data-filter="${key}">${t(key, lang)}</button>`).join('');
      const filtered = active === 'all' ? items : items.filter(item => normalizeCategory(item.category).key === active);
      host.innerHTML = '';
      if (!filtered.length) {
        host.innerHTML = `<div class="card"><p>${t('portfolioEmpty', lang)}</p></div>`;
        return;
      }
      filtered.forEach((item, idx) => {
        const card = document.createElement('article');
        const cat = normalizeCategory(item.category, lang);
        const src = item.singleImage || item.afterImage;
        const isBefore = /before|vorher/i.test(src || '') || /before|vorher/i.test(item.title || '');
        const isAfter = /after|nachher/i.test(src || '') || /after|nachher/i.test(item.title || '');
        card.className = 'portfolio-card portfolio-card--full reveal in-view';
        card.innerHTML = `<button type="button" class="portfolio-media" data-open-lightbox="${idx}"><img loading="lazy" src="${ROOT}${src}" alt="${item.title}">${isBefore?`<span class="stage-tag stage-before">${t('before', lang)}</span>`:''}${isAfter?`<span class="stage-tag stage-after">${t('after', lang)}</span>`:''}</button><div class="body"><div class="meta-line"><span class="badge">${cat.label}</span><span>${item.city || ''}</span></div><h3>${item.title}</h3><p>${(item.description && (item.description[lang] || item.description.de)) || ''}</p></div>`;
        host.appendChild(card);
      });
      revealNow(host);
    };
    if (filterHost) filterHost.addEventListener('click', e => { const btn = e.target.closest('[data-filter]'); if (!btn) return; active = btn.dataset.filter; doRender(); });
    doRender();
    host.addEventListener('click', e => {
      const media = e.target.closest('[data-open-lightbox]');
      if (!media) return;
      const filtered = active === 'all' ? items : items.filter(item => normalizeCategory(item.category).key === active);
      const selected = filtered[Number(media.dataset.openLightbox)];
      const match = lightboxLookup.get(selected.singleImage) || lightboxLookup.get(selected.afterImage) || { ...selected, afterImage: selected.singleImage, singleImage: selected.singleImage, hasCompare: false };
      openLightbox(match);
    });
    window.addEventListener('languagechange-internal', doRender);
  }
}

function injectPackageLists() {

    const lang = document.documentElement.dataset.lang || 'de';
    document.querySelectorAll('[data-package-works]').forEach(el => el.innerHTML = packageWorks[lang].map(item => `<li>${item}</li>`).join(''));
    document.querySelectorAll('[data-package-not]').forEach(el => el.innerHTML = packageNotIncluded[lang].map(item => `<li>${item}</li>`).join(''));
  }

  function initFaq() {
    document.querySelectorAll('[data-faq-autofill]').forEach(host => {
      const lang = document.documentElement.dataset.lang || 'de';
      host.innerHTML = `<details><summary>${t('faqAreaQ', lang)}</summary><p>${t('faqAreaA', lang)}</p></details><details><summary>${t('faqMaterialQ', lang)}</summary><p>${t('faqMaterialA', lang)}</p></details><details><summary>${t('faqReplyQ', lang)}</summary><p>${t('faqReplyA', lang)}</p></details><details><summary>${t('faqWhatsappQ', lang)}</summary><p>${t('faqWhatsappA', lang)}</p></details><details><summary>${t('faqPartnerQ', lang)}</summary><p>${t('faqPartnerA', lang)}</p></details>`;
    });
  }

  function initHomeEnhancements() {}

  function initCursorFx() {
    if (window.innerWidth <= 860) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);
    let raf = 0, x = window.innerWidth/2, y = window.innerHeight/2;
    const render = () => {
      glow.style.left = x + 'px';
      glow.style.top = y + 'px';
      document.documentElement.style.setProperty('--mx', x + 'px');
      document.documentElement.style.setProperty('--my', y + 'px');
      raf = 0;
    };
    window.addEventListener('mousemove', e => {
      x = e.clientX; y = e.clientY;
      glow.classList.add('is-visible');
      if (!raf) raf = requestAnimationFrame(render);
    }, {passive:true});
    window.addEventListener('mousedown', () => glow.classList.add('is-press'));
    window.addEventListener('mouseup', () => glow.classList.remove('is-press'));
    document.addEventListener('mouseleave', () => glow.classList.remove('is-visible'));
  }


  function updatePackageCards() {
    const lang = document.documentElement.dataset.lang || 'de';
    document.querySelectorAll('[data-package-card]').forEach(el => {
      const key = el.dataset.packageCard;
      if (key === 'mini') el.textContent = `${t('packageMiniName', lang)} · ${t('packageHour2', lang)}`;
      if (key === 'standard') el.textContent = `${t('packageStandardName', lang)} · ${t('packageHour4', lang)}`;
      if (key === 'day') el.textContent = `${t('packageDayName', lang)} · ${t('packageHour6', lang)}`;
    });
  }


  function hydrateReviewLinks() {
    document.querySelectorAll('[data-review-link]').forEach(link => {
      const url = (CONFIG.reviewUrl || '').trim();
      if (url) {
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener';
        link.removeAttribute('aria-disabled');
      } else {
        link.href = '#';
        link.removeAttribute('target');
        link.removeAttribute('rel');
        link.setAttribute('aria-disabled', 'true');
      }
    });
  }

  function updateDynamicContent() { injectPackageLists(); updatePackageCards(); initFaq(); window.dispatchEvent(new Event('languagechange-internal')); }

  document.addEventListener('DOMContentLoaded', () => {
    renderShell();
    try { localStorage.removeItem('site-lang'); } catch {}
    initSwitchers();
    applyTheme(storage.get('site-theme', 'system'));
    applyLanguage(langSession.get('de'));
    initReveal(); initAnalytics(); initTrackedClicks(); initContactForm(); initQuickPrice(); initPortfolio(); initFaq(); injectPackageLists(); initHomeEnhancements(); initCursorFx();
    if ('serviceWorker' in navigator) { window.addEventListener('load', () => navigator.serviceWorker.register(`${ROOT}sw.js`).catch(() => {})); }
  });
})();
