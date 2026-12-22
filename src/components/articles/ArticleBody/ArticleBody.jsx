import { Lightbulb } from 'lucide-react';
import { parseArticleContent } from '@/utils/articleContent';
import styles from './ArticleBody.module.css';

const renderInline = (text) =>
  String(text)
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      return <span key={index}>{part}</span>;
    });

/** Renders the lightweight article markup as readable, styled content. */
export default function ArticleBody({ content = '', compact = false }) {
  const blocks = parseArticleContent(content);

  if (blocks.length === 0) {
    return <p className={styles.empty}>هنوز محتوایی برای این مقاله ثبت نشده است.</p>;
  }

  return (
    <div className={`${styles.body} ${compact ? styles.compact : ''}`}>
      {blocks.map((block, index) => {
        if (block.type === 'heading') {
          if (block.level === 3) {
            return (
              <h3 key={index} className={styles.h3}>
                {renderInline(block.text)}
              </h3>
            );
          }
          return (
            <h2 key={index} id={block.id} className={styles.h2}>
              <span className={styles.h2Mark} aria-hidden="true" />
              {renderInline(block.text)}
            </h2>
          );
        }

        if (block.type === 'list') {
          return (
            <ul key={index} className={styles.list}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <span className={styles.bullet} aria-hidden="true" />
                  <span>{renderInline(item)}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === 'tip') {
          return (
            <div key={index} className={styles.tip} role="note">
              <span className={styles.tipIcon} aria-hidden="true">
                <Lightbulb size={18} strokeWidth={1.9} />
              </span>
              <p>{renderInline(block.text)}</p>
            </div>
          );
        }

        return (
          <p key={index} className={styles.p}>
            {renderInline(block.text)}
          </p>
        );
      })}
    </div>
  );
}
