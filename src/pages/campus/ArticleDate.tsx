// 日期：學校原發布日跟維訊刊登日不同時，兩個都寫清楚
export default function ArticleDate({ date, originalDate }: { date: string; originalDate?: string }) {
  if (!originalDate) return <time dateTime={date}>{date}</time>;
  return (
    <>
      原發布 <time dateTime={originalDate}>{originalDate}</time>，維訊刊登 <time dateTime={date}>{date}</time>
    </>
  );
}
