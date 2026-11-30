/**
 * 프로필 사진 — 2026.12 교수님 제공 「유경원_상명대_반명함판」(3:4).
 * next.config 에서 images.unoptimized 이므로 next/image 를 쓰지 않고
 * 미리 리사이즈한 파일을 <picture> 로 서빙한다.
 * (원본 1086×1448 → assets/portrait-2026-smu-original.png 에 보관, public 에는 두지 않음)
 * 구 사진(portrait-720/360)은 public 에 남겨 두었으나 더 이상 쓰지 않는다.
 */
export default function Portrait({
  size = 960,
  className = "",
  eager,
}: {
  size?: 960 | 480;
  className?: string;
  eager?: boolean;
}) {
  return (
    <picture>
      <source srcSet={`/portrait-smu-${size}.webp`} type="image/webp" />
      <img
        src={`/portrait-smu-${size}.jpg`}
        width={size}
        height={Math.round((size * 4) / 3)}
        alt="유경원 교수"
        className={className}
        loading={eager ?? size === 960 ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}
