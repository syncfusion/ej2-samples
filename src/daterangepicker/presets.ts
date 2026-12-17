import { loadCultureFiles } from '../common/culture-loader';
import { DateRangePicker } from '@syncfusion/ej2-calendars';
/**
 * DateRangePicker Presets sample
 */
(window as any).default = (): void => {
    loadCultureFiles();
    
    const cultureElement = document.getElementById("cultureID") as HTMLSelectElement;
    const currentCulture = cultureElement?.value || 'en';
    
    const labelsByLanguage: any = {
        en: ['This Week', 'This Month', 'Last Month', 'Last Year'],
        de: ['Diese Woche', 'Dieser Monat', 'Letzter Monat', 'Letztes Jahr'],
        'fr-CH': ['Cette semaine', 'Ce mois-ci', 'Le mois dernier', 'L\'année dernière'],
        ar: ['هذا الأسبوع', 'هذا الشهر', 'الشهر الماضي', 'السنة الماضية'],
        zh: ['本周', '本月', '上个月', '去年'],
    };

    const currentLabels = labelsByLanguage[currentCulture] || labelsByLanguage['en'];
    
    const today = new Date();

    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - ((today.getDay() + 7) % 7));

    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);

    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    const lastMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);

    const lastYearStart = new Date(today.getFullYear() - 1, 0, 1);
    const lastYearEnd = new Date(today.getFullYear() - 1, 11, 31);

    let daterangepicker: DateRangePicker = new DateRangePicker({
        locale: currentCulture,
        placeholder: "Select a range",
        presets: [
            { label: currentLabels[0], start: new Date(weekStart), end: new Date(weekEnd) },
            { label: currentLabels[1], start: new Date(monthStart), end: new Date(monthEnd) },
            { label: currentLabels[2], start: new Date(lastMonthStart), end: new Date(lastMonthEnd) },
            { label: currentLabels[3], start: new Date(lastYearStart), end: new Date(lastYearEnd) }
        ]
    });
    daterangepicker.appendTo('#daterangepicker');
    
    const cultureDDElement = document.getElementById("sb-setting-culture_hidden") || null;

    if (cultureDDElement) {
        cultureDDElement.addEventListener('change', function (event) {
            var selectedLanguage = (event.target as HTMLSelectElement).value;
            updatePresetLabels(selectedLanguage);
        });
    }

    function updatePresetLabels(languageCode: string): void {
        const newLabels = labelsByLanguage[languageCode] || labelsByLanguage['en'];
    
        for (let index = 0; index < daterangepicker.presets.length; index++) {
            if (index >= newLabels.length) break;
            daterangepicker.presets[index].label = newLabels[index];
        }
        daterangepicker.locale = languageCode;
        daterangepicker.refresh();
    }
};
