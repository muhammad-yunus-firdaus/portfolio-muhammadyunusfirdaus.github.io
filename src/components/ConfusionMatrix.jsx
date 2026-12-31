import React, { useState } from 'react';
import { shoeTest, getShoeTestTotals } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import locales from '../data/locales';

const getCellStyle = (count, isCorrect) => {
    if (isCorrect) return 'bg-benar font-extrabold text-black';
    if (count === 0) return 'bg-nol font-semibold text-nol-teks';
    return 'bg-salah font-semibold text-white';
};

export default function ConfusionMatrix() {
    const [selected, setSelected] = useState(null);
    const { lang } = useLanguage();
    const t = locales[lang].shoeTest;
    const { labels, matrix } = shoeTest;

    const describe = ({ row, col }) => {
        const count = matrix[row][col];
        if (row === col) {
            const rowTotal = matrix[row].reduce((sum, n) => sum + n, 0);
            return t.correct(count, rowTotal, labels[row]);
        }
        return t.wrong(count, labels[row], labels[col]);
    };

    const { total, correct } = getShoeTestTotals();
    const sentence = selected
        ? describe(selected)
        : t.summary(correct, total, Math.round((correct / total) * 100));

    return (
        <div>
            <h2 id="shoe-test-title" className="text-xl font-semibold leading-snug">
                {t.title}
            </h2>

            {/* Room for the longest sentence is reserved so the table does not move */}
            <p aria-live="polite" className="mt-2 min-h-[3.5rem] text-lg leading-7 xl:min-h-[1.75rem]">
                {sentence}
            </p>

            {/* -mx-1 cancels the outer border-spacing so the table lines up with the text */}
            <table
                aria-labelledby="shoe-test-title"
                className="-mx-1 mt-3 w-[calc(100%+0.5rem)] table-fixed border-separate border-spacing-1"
            >
                <colgroup>
                    <col className="w-20 lg:w-24" />
                </colgroup>
                <thead className="text-sm lg:text-base">
                    <tr>
                        <th scope="col" className="pb-1 text-left font-normal">
                            {t.actual}
                        </th>
                        {labels.map((label) => (
                            <th key={label} scope="col" className="pb-1 text-center font-semibold">
                                {label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {matrix.map((counts, row) => (
                        <tr key={labels[row]}>
                            <th scope="row" className="text-left text-sm font-semibold lg:text-base">
                                {labels[row]}
                            </th>
                            {counts.map((count, col) => {
                                const isSelected = selected?.row === row && selected?.col === col;
                                return (
                                    <td key={labels[col]} className="p-0">
                                        <button
                                            type="button"
                                            aria-pressed={isSelected}
                                            aria-label={t.cellLabel(labels[row], labels[col], count)}
                                            onClick={() => setSelected(isSelected ? null : { row, col })}
                                            className={`matrix-cell ${getCellStyle(count, row === col)}`}
                                        >
                                            {count}
                                        </button>
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>

            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm lg:text-base">
                <li className="flex items-center gap-2">
                    <span aria-hidden="true" className="h-4 w-4 rounded-sm bg-benar" />
                    {t.legendCorrect}
                </li>
                <li className="flex items-center gap-2">
                    <span aria-hidden="true" className="h-4 w-4 rounded-sm bg-salah" />
                    {t.legendWrong}
                </li>
            </ul>
            <p className="mt-4 text-base leading-6">{t.howToRead}</p>
            <p className="mt-2 text-base leading-6">{t.note}</p>
        </div>
    );
}
