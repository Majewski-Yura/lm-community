import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { LEGAL_DOCS, type LegalBlock } from '../data/legalPagesData';
import { typograph } from '../lib/typograph';
import { Footer } from './Footer';

interface LegalSubpageViewProps {
  slug: string;
  onBackHome: () => void;
  onNavigateAnchor: (href: string) => void;
  onOpenLegal: (slug: string) => void;
}

const documentText = 'text-[#1a1612] text-[14px] sm:text-[15px] font-normal leading-[1.65]';
const sectionHeading = 'pt-5 font-headline text-[#020201] text-[20px] sm:text-[22px] font-semibold leading-[1.35]';
const contactPattern = /(https:\/\/[^\s<>()«»]+|[a-z0-9][a-z0-9._%+-]*@[a-z0-9.-]+\.[a-z]{2,})/gi;

function legalText(value: string) {
  return typograph(value).split(contactPattern).map((part, index) => index % 2 === 0 ? part : (
    <a
      key={index}
      href={part.startsWith('https://') ? part : `mailto:${part}`}
      className="text-[#8c4503] underline underline-offset-2 [overflow-wrap:anywhere]"
    >
      {part}
    </a>
  ));
}

function DocumentBlock({ block }: { block: LegalBlock }) {
  if (typeof block === 'string') {
    const isHeading = /^(\d+\.\s+|Часть\s+\d+|Реквизиты|Приложение)/.test(block) && block.length < 110;
    return isHeading ? <h2 className={sectionHeading}>{block}</h2> : <p className={documentText}>{block}</p>;
  }

  if (block.type === 'table') {
    return (
      <div className="overflow-x-auto" tabIndex={block.columns.length > 2 ? 0 : undefined}>
        <table className={`w-full border-collapse border border-black/15 text-left ${documentText} ${block.columns.length > 2 ? 'min-w-[460px]' : 'table-fixed sm:table-auto'}`}>
          <thead className="bg-[#eee6d7]">
            <tr>
              {block.columns.map((heading, index) => (
                <th key={heading} scope="col" className={`border border-black/15 px-3 py-2.5 font-semibold ${index === 0 && block.columns.length === 2 ? 'w-[34%]' : ''}`}>
                  {typograph(heading)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, index) => (
              <tr key={index}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="border border-black/15 px-3 py-2.5 align-top whitespace-pre-line [overflow-wrap:anywhere]">
                    <span>{legalText(cell)}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (block.type === 'heading') return <h2 className={sectionHeading}>{typograph(block.text)}</h2>;
  if (block.type === 'quote') {
    return <blockquote className={`border-l-2 border-[#dec69a] pl-4 ${documentText}`}>{legalText(block.text)}</blockquote>;
  }

  return <p className={`whitespace-pre-line ${documentText}`}>{legalText(block.text)}</p>;
}

export const LegalSubpageView: React.FC<LegalSubpageViewProps> = ({
  slug,
  onBackHome,
  onNavigateAnchor,
  onOpenLegal,
}) => {
  const doc = LEGAL_DOCS[slug];

  if (!doc) {
    return null;
  }

  const [first, ...content] = doc.blocks;
  const hasLegacyDate = first.startsWith('Дата');
  const dates = doc.dates ?? (hasLegacyDate ? [first] : []);
  const title = hasLegacyDate ? content[0] : first;

  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#020201]">
      {/* Dark Hero Header Band matching Tilda Legal Pages */}
      <div className="bg-[#020201] pt-[108px] pb-[56px] px-4 sm:px-6">
        <div className="max-w-[1240px] mx-auto">
          <button
            type="button"
            data-lm-home=""
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-[#dec69a] hover:text-white text-[13px] font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Вернуться на&nbsp;главную</span>
          </button>

          {dates.length > 0 && (
            <div className="mt-6 text-[#dec69a] text-[12px] font-medium tracking-[2px] uppercase">
              {dates.map((date) => <div key={date}>{typograph(date)}</div>)}
            </div>
          )}

          <h1 className="mt-3 font-headline text-[#ffffff] text-[26px] sm:text-[34px] lg:text-[40px] font-medium leading-[1.18]">
            {typograph(typeof title === 'string' ? title : doc.pageTitle)}
          </h1>
        </div>
      </div>

      {/* Main Document Body */}
      <main className="flex-1 bg-[#ffffff] py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-[1240px] mx-auto space-y-4">
          {(hasLegacyDate ? content.slice(1) : content).map((block, index) => (
            <DocumentBlock key={index} block={block} />
          ))}

          <div className="pt-10 border-t border-black/10">
            <button
              type="button"
              data-lm-home=""
              onClick={onBackHome}
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#020201] hover:bg-[#d28802] text-white px-6 py-3 text-[12px] font-semibold uppercase tracking-[1px] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>На&nbsp;главную страницу сообщества</span>
            </button>
          </div>
        </div>
      </main>

      <Footer onNavigateAnchor={onNavigateAnchor} onOpenLegal={onOpenLegal} />
    </div>
  );
};
