import { IconFolder, IconTag, IconSearch, IconLock } from "./Icons";

const items = [
  {
    icon: <IconFolder size={20} />,
    title: "컬렉션으로 정리",
    desc: "주제별로 폴더를 만들고 드래그로 옮기세요.",
  },
  {
    icon: <IconTag size={20} />,
    title: "태그와 자동 분류",
    desc: "원하는 만큼 태그를 달고, 빠르게 다시 찾아보세요.",
  },
  {
    icon: <IconSearch size={20} />,
    title: "즉각적인 검색",
    desc: "파일명, 태그, 날짜로 단숨에 도달합니다.",
  },
  {
    icon: <IconLock size={20} />,
    title: "당신만의 공간",
    desc: "비공개가 기본. 원할 때만 링크로 공유합니다.",
  },
];

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-head">
          <div className="section-eyebrow">FEATURES</div>
          <h2>필요한 만큼만, 정확하게.</h2>
        </div>
        <div className="feature-grid">
          {items.map((it) => (
            <div className="feature" key={it.title}>
              <div className="feature-icon">{it.icon}</div>
              <h4>{it.title}</h4>
              <p>{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
