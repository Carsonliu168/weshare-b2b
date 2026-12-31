import { useFitText } from '../lib/useFitText';

interface Props {
  lines: string[][]; // 每行再拆成詞組，真的放不下時只在詞組之間換行
}

// 每行維持一行的標題，放不下就等比例縮小
export default function FitLines({ lines }: Props) {
  const ref = useFitText<HTMLSpanElement>(lines);

  return (
    <span ref={ref} className="block">
      {lines.map((phrases) => (
        <span key={phrases.join('')} className="block">
          {phrases.map((phrase) => (
            <span key={phrase} className="inline-block whitespace-pre">
              {phrase}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}
