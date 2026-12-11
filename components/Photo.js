export default function Photo({ src, alt, tall = false, sample = true }) {
  return (
    <figure className={`photo${tall ? " tall" : ""}`}>
      <img src={src} alt={alt} />
      {sample && <span className="sample-tag-img">Sample photo</span>}
    </figure>
  );
}
