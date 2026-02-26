// utils/date.pipe.ts
export const DryDatePipe = (
    value: string | Date,
    format: 'date' | 'datetime' | 'time' | 'longdate' = 'date',
    locale = 'fr-FR',
) => {
    const date = new Date(value);
    if (isNaN(date.getTime())) return '';

    const capitalize = (text: string) =>
        text.charAt(0).toUpperCase() + text.slice(1);

    switch (format) {
        case 'datetime':
            return date.toLocaleString(locale, {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            });

        case 'time':
            return date.toLocaleTimeString(locale, {
                hour: '2-digit',
                minute: '2-digit',
            });

        case 'longdate': {
            const formatted = date.toLocaleDateString(locale, {
                weekday: 'long',
                day: '2-digit',
                month: 'long',
                year: 'numeric',
            });

            // 👉 Mercredi 20 Janvier 2025
            return formatted
                .split(' ')
                .map((part, index) =>
                    index === 0 || index === 2 ? capitalize(part) : part
                )
                .join(' ');
        }

        default:
            return date.toLocaleDateString(locale, {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
            });
    }
};
